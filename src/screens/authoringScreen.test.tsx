/**
 * Content authoring screen — the gates that must not depend on the UI.
 *
 * The engine tests prove the rules. This file proves the screen cannot get
 * around them: with no reviewer session it refuses to move a stage, it shows the
 * validation errors a learner would never see, and it shows the stage the server
 * recorded rather than any stage held locally.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import React from 'react';
import { Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import AuthoringScreen from './AuthoringScreen';
import * as remote from '../reviews/remote';

jest.mock('../reviews/remote', () => ({
  apiConfig: () => ({ url: '', key: '' }),
  reviewsConfigured: jest.fn(() => true),
  fetchReviewRows: jest.fn(async () => []),
  signInReviewer: jest.fn(),
  postDecision: jest.fn(),
}));

const texts = (tree: { root: TestNode }): string[] =>
  tree.root
    .findAllByType(Text)
    .map((node: TestNode) =>
      Array.isArray(node.props.children)
        ? node.props.children.join('')
        : String(node.props.children ?? ''),
    );

describe('authoring screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (remote.fetchReviewRows as jest.Mock).mockResolvedValue([]);
    (remote.reviewsConfigured as jest.Mock).mockReturnValue(true);
  });

  it('shows the validation errors on the seeded content', async () => {
    let tree!: TestRendererHandle;
    await TestRenderer.act(async () => {
      tree = TestRenderer.create(<AuthoringScreen />);
    });
    const all = texts(tree).join('\n');
    expect(all).toMatch(/Blocking · impossible scoring/);
    expect(all).toMatch(/outside the 3 options/);
  });

  it('refuses to move a stage without a reviewer session', async () => {
    let tree!: TestRendererHandle;
    await TestRenderer.act(async () => {
      tree = TestRenderer.create(<AuthoringScreen />);
    });
    const moveButton = tree.root
      .findAllByType(require('react-native').Pressable)
      .find((node: TestNode) => texts({ root: node }).some((t) => /Move to/.test(t)));
    await TestRenderer.act(async () => {
      moveButton!.props.onPress();
    });
    expect(texts(tree).join('\n')).toMatch(/Sign in as a reviewer first/);
    expect(remote.postDecision).not.toHaveBeenCalled();
  });

  it('will not publish seeded content that fails validation', async () => {
    let tree!: TestRendererHandle;
    await TestRenderer.act(async () => {
      tree = TestRenderer.create(<AuthoringScreen />);
    });
    const publishButton = tree.root
      .findAllByType(require('react-native').Pressable)
      .find((node: TestNode) => texts({ root: node }).some((t) => /Publish/.test(t)));
    await TestRenderer.act(async () => {
      publishButton!.props.onPress();
    });
    const all = texts(tree).join('\n');
    expect(all).toMatch(/Cannot publish from Draft|Cannot publish:/);
    expect(remote.postDecision).not.toHaveBeenCalled();
  });

  it('offers a preview with the review banner for unapproved content', async () => {
    let tree!: TestRendererHandle;
    await TestRenderer.act(async () => {
      tree = TestRenderer.create(<AuthoringScreen />);
    });
    const previewButton = tree.root
      .findAllByType(require('react-native').Pressable)
      .find((node: TestNode) => texts({ root: node }).some((t) => /Preview as a learner/.test(t)));
    await TestRenderer.act(async () => {
      previewButton!.props.onPress();
    });
    expect(texts(tree).join('\n')).toMatch(
      /REVIEW REQUIRED — this is a preview of unapproved content/,
    );
  });

  it('shows the stage the server recorded, not a local one', async () => {
    (remote.fetchReviewRows as jest.Mock).mockResolvedValue([
      {
        id: 'r1',
        item_id: 'q-demo-shock',
        item_kind: 'question',
        version: '1.0',
        from_stage: 'draft',
        to_stage: 'clinical_review',
        decision: 'advance',
        reviewer_name: 'A. Reviewer',
        reviewer_role: 'author',
        reviewer_credentials: null,
        source: null,
        reference: null,
        notes: null,
        decided_at: '2026-12-05T09:00:00Z',
      },
    ]);
    let tree!: TestRendererHandle;
    await TestRenderer.act(async () => {
      tree = TestRenderer.create(<AuthoringScreen />);
    });
    const all = texts(tree).join('\n');
    expect(all).toMatch(/A\. Reviewer \(author\)/);
    expect(all).toMatch(/Stage: In clinical review/);
  });
});
