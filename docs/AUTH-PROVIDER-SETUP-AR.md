# إعداد تسجيل الدخول بـ Google و Facebook — قائمة فحص للمالك

> الهدف: تسجيل دخول Google يشتغل للعامة على الويب والموبايل، و Facebook
> يفضل مقفول بصدق لحد ما تطبيق Meta يبقى Live. كل القيم تحت انسخها
> بالحرف — أي اختلاف في شرطة مائلة أخيرة `/` ممكن يكسّر الرجوع.

## القيم الثابتة (انسخها زي ما هي)

| الحاجة | القيمة |
|---|---|
| رابط التطبيق على الويب (Site URL) | `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/` |
| Redirect URL للويب (allowlist) | `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/` |
| Redirect URL للموبايل (allowlist) | `nurseverse://oauth` |
| رابط الـ Callback بتاع Supabase (لـ Google و Meta) | `https://tqdoaoubsiidslemwnpf.supabase.co/auth/v1/callback` |
| دومين التطبيق (Meta App Domains) | `ahmedelhadad5699-eg.github.io` |
| رابط سياسة الخصوصية (Meta) | `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/privacy.html` |
| رابط حذف البيانات (Meta) | `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/data-deletion.html` |

## 1) Supabase — Authentication → URL Configuration

- [ ] **Site URL** = `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/`
- [ ] **Redirect URLs** فيها السطرين دول بالظبط (كل واحد في سطر):
  - `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/`
  - `nurseverse://oauth`
- [ ] مفيش روابط قديمة أو تجريبية (localhost مثلاً) سايبها من غير قصد —
  أي رابط في القائمة دي مسموح يرجع له تسجيل الدخول.

> ملحوظة مهمة: لو الـ Redirect URL مش في القائمة، Supabase مش بيغلط
> بصوت عالي — بيرجع المستخدم على الـ Site URL وخلاص، فالمشكلة تبان
> كأن تسجيل الدخول «ما عملش حاجة». عشان كده القائمة دي أول حاجة تتراجع.

## 2) Supabase — Authentication → Providers → Google

- [ ] Google **مفعّل** (Enabled).
- [ ] **Client ID** و **Client Secret** من نفس الـ OAuth Client في Google
  Cloud (مش من مشروعين مختلفين، ومفيش مسافات زيادة في أول/آخر القيمة).
- [ ] لو غيّرت الـ Secret في Google Cloud، حدّثه هنا في نفس الوقت —
  سر قديم = خطأ `Unable to exchange external code` بعد ما المستخدم
  يختار حسابه، ودي من أشهر أسباب فشل الرجوع.

## 3) Google Cloud Console — APIs & Services → Credentials

- [ ] نوع العميل: **Web application**.
- [ ] **Authorized redirect URIs** فيها بالظبط:
  `https://tqdoaoubsiidslemwnpf.supabase.co/auth/v1/callback`
  (ده رابط Supabase، مش رابط التطبيق — Google بيرجع لـ Supabase الأول،
  و Supabase بيرجع للتطبيق).
- [ ] **Authorized JavaScript origins** (اختياري هنا لأن الرجوع بيتم
  عن طريق Supabase): ممكن تضيف `https://ahmedelhadad5699-eg.github.io`
  لو طلبها، من غير مسار بعد الدومين.
- [ ] شاشة الموافقة (OAuth consent screen): نوعها **External**، وحالتها
  **In production** (مش Testing) — في وضع Testing بس الحسابات اللي
  ضايفها كـ Test users هي اللي تقدر تدخل، وباقي الناس بتترفض.
- [ ] اسم التطبيق واللوجو ورابط الخصوصية في شاشة الموافقة مظبوطين
  باسم NurseVerse.

## 4) Meta for Developers — تطبيق Facebook

الحالة الحالية: المزوّد مفعّل في Supabase والتطبيق موجود، لكن زرار
Facebook في التطبيق مقفول «Coming soon» بقرار المالك (2026-12-07) لحد
ما تطبيق Meta يبقى **Live**، لأن التطبيق في وضع Development بيسمح
بس للأدمن والمطوّرين والمختبرين — العامة بيجيلهم رفض من Facebook.

- [ ] **App Domains** فيها: `ahmedelhadad5699-eg.github.io`
- [ ] منتج **Facebook Login → Settings → Valid OAuth Redirect URIs**
  فيها بالظبط:
  `https://tqdoaoubsiidslemwnpf.supabase.co/auth/v1/callback`
- [ ] **Client OAuth Login** و **Web OAuth Login** مفعّلين.
- [ ] **Privacy Policy URL** =
  `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/privacy.html`
- [ ] **Data Deletion Instructions URL** =
  `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/data-deletion.html`
- [ ] أيقونة التطبيق والاسم والتصنيف مظبوطين.
- [ ] الصلاحيات المطلوبة بس `public_profile` و `email` — أي صلاحية
  زيادة معناها مراجعة أطول من غير داعي.
- [ ] لو Meta طلبت **App Review** لصلاحية `email`: قدّم شرح استخدام
  واضح (تسجيل دخول المتعلمين وربط تقدّمهم) وفيديو/خطوات تجربة،
  واستنى الاعتماد.
- [ ] بعد الاعتماد: بدّل وضع التطبيق من **Development** إلى **Live**
  (المفتاح اللي فوق في لوحة التطبيق).
- [ ] جرّب بحساب Facebook **مش** أدمن ولا مختبر في التطبيق — ده
  الاختبار الحقيقي إن العامة تقدر تدخل.
- [ ] بعد ما ينجح: بلّغ Muse يقلب `FACEBOOK_LIVE` إلى `true` في
  `src/backend/config.ts` وينشر — قبل الخطوة دي الزرار يفضل مقفول.

## 5) Supabase — Authentication → Providers → Facebook

- [ ] Facebook **مفعّل**، و **App ID** و **App Secret** من نفس تطبيق
  Meta اللي فوق (السر الحالي محفوظ؛ لو اتغيّر في Meta حدّثه هنا).

## 6) اختبار بعد أي تغيير

- [ ] من متصفح خاص (Incognito) على رابط التطبيق: «Continue with
  Google» → اختيار حساب → رجوع للتطبيق ودخول فعلي.
- [ ] كرر على الموبايل (المتصفح، وبعدين التطبيق لو متثبت).
- [ ] جرّب إلغاء شاشة Google في النص: لازم تظهر رسالة «Google sign-in
  didn't finish» مع زرار إعادة محاولة، مش رسالة رابط إيميل.
- [ ] لو ظهر خطأ، صوّر الشاشة — سطر **Details** اللي تحت الرسالة فيه
  كود الخطأ ووصفه من السيرفر، وهو اللي بيحدد السبب بالظبط.

## أكواد أخطاء شائعة ومعناها

| الكود / الوصف | المعنى الغالب | الحل |
|---|---|---|
| `unexpected_failure` — Unable to exchange external code | سر العميل (Client Secret) غلط أو قديم في Supabase | راجع خطوة 2 و 5 |
| `bad_oauth_state` / `bad_oauth_callback` | الرجوع وصل من غير حالة صالحة (رابط قديم/معدّل، أو بدء من مكان ورجوع لمكان تاني) | إعادة المحاولة من نفس المتصفح؛ راجع قائمة Redirect URLs |
| `access_denied` | المستخدم لغى/رفض في شاشة المزوّد، أو التطبيق مش معتمد للعامة (Meta) | إعادة محاولة؛ لـ Facebook: خطوة 4 |
| `identity_already_exists` / `email_exists` | الإيميل له حساب بطريقة دخول تانية | الدخول بالإيميل وكلمة السر |
| `otp_expired` | رابط إيميل (تأكيد/استعادة) انتهى أو اتستخدم | طلب رابط جديد |
| خطأ Google: `redirect_uri_mismatch` | رابط الـ Callback مش مسجل في Google Cloud | خطوة 3 |
| خطأ Facebook: app not available / development mode | تطبيق Meta لسه مش Live | خطوة 4 |

## اللي اتأكد منه برمجياً (2026-12-07، من غير أي بيانات دخول)

- `GET /auth/v1/settings`: ‏`google: true` و `facebook: true` — المزوّدان
  مفعّلان في مشروع Supabase.
- `GET /auth/v1/authorize?provider=google|facebook`: الاتنين بيرجعوا
  302 لصفحة المزوّد بـ `redirect_uri` هو Callback بتاع Supabase —
  يعني إعدادات المزوّد الأساسية موجودة.
- `GET /auth/v1/callback` من غير حالة صالحة: بيرجع على
  `https://ahmedelhadad5699-eg.github.io/nurseverse-v3/` مع خطأ في
  الـ query string — يعني الـ Site URL مظبوط، وأخطاء الرجوع بتوصل
  للتطبيق (والتطبيق دلوقتي بيقراها وبيعرضها صح بدل ما يتجاهلها).
- اللي **مش** ممكن يتأكد من بره: صحة الـ Client Secret، وحالة شاشة
  موافقة Google (Testing ولا Production)، وحالة تطبيق Meta
  (Development ولا Live)، ومحتوى قائمة Redirect URLs — دول لازم
  يتراجعوا من اللوحات بالخطوات اللي فوق.
