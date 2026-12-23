import type { HandsOnGuide } from '../types/academy';

export const HANDS_ON_B: Record<string, HandsOnGuide> = {
  'm8-l1': {
    goal: 'هتتعلم بنفسك تفرّق عمليًا بين Encoding (Base64 قابل للعكس بدون مفتاح) و Hashing (SHA-256 باتجاه واحد) و Encryption (تشفير بمفتاح).',
    whereToPractice: 'Terminal على Ubuntu/WSL (أو موقع gchq.github.io/CyberChef في المتصفح).',
    steps: [
      {
        title: 'جرّب الترميز (Base64 Encoding) وعكسه',
        instruction:
          'حوّل كلمة سرية تجريبية إلى Base64 وبعدين ارجع فكها. لاحظ إنك محتاجتش أي مفتاح سري!',
        command: `echo -n "CyberNexus2025" | base64
echo "Q3liZXJOZXh1czIwMjU=" | base64 -d`,
        expectedOutput: `Q3liZXJOZXh1czIwMjU=
CyberNexus2025`,
        explanation:
          'الفلاج -n مهم عشان ميحطش سطر فاضي في الآخر. Base64 مجرد ترميز لنقل البيانات بأمان وسط النصوص — مش حماية ومش تشفير أبدًا.',
      },
      {
        title: 'جرّب البصمة (SHA-256 Hashing)',
        instruction:
          'احسب SHA-256 لنفس الكلمة وشوف إن مفيش أمر -d يرجّعها لأصلها.',
        command: `echo -n "CyberNexus2025" | sha256sum
echo -n "cyberNexus2025" | sha256sum`,
        expectedOutput: `قيمتين مختلفتين تمامًا بطول 64 حرف لكل واحدة`,
        explanation:
          'تغيير حرف C كبير إلى c صغير غيّر البصمة كلها (Avalanche Effect)، وطول الناتج دايمًا ثابت 256-bit بغض النظر عن طول النص المدخل.',
      },
      {
        title: 'طبّق تشفير AES-256 حقيقي بمفتاح (OpenSSL)',
        instruction:
          'شفّر جملة تجريبية ثم فك تشفيرها بمفتاح سرّي باستخدام openssl.',
        command: `echo "Top Secret Note" | openssl enc -aes-256-cbc -pbkdf2 -base64 -pass pass:MyStrongKey! -out secret.enc
cat secret.enc
openssl enc -d -aes-256-cbc -pbkdf2 -base64 -pass pass:MyStrongKey! -in secret.enc`,
        expectedOutput: `سطر مشفر عشوائي
Top Secret Note`,
        explanation:
          'Encryption بيسمحلك ترجّع البيانات الأصلية لكن فقط لمن يملك المفتاح السري الصحيح. الفلاج -pbkdf2 ضروري لاشتقاق مفتاح قوي بشكل حديث.',
      },
    ],
    commonMistake:
      'الاعتماد على Base64 لإخفاء مفاتيح API أو كلمات المرور داخل الكود — أي شخص يقرأها ويفكها في ثانية بأمر base64 -d.',
  },
  'm8-l2': {
    goal: 'هتتعلم تشوف بعينك ليه تخزين كلمات المرور بـ SHA-256 العادي خطر، وإزاي Salt + خوارزمية بطيئة زي scrypt بتحبط تخمين الملايين في الثانية.',
    whereToPractice: 'Terminal باستخدام python3 الجاهز (بدون تثبيت أي مكتبة خارجية).',
    steps: [
      {
        title: 'قارن SHA-256 بدون Salt لنفس كلمة المرور',
        instruction:
          'نفّذ الأمر وشوف لو مستخدمين عندهم نفس الباسورد إيه اللي بيحصل.',
        command: `python3 -c '
import hashlib
p = b"Password123!"
print("User1:", hashlib.sha256(p).hexdigest()[:24])
print("User2:", hashlib.sha256(p).hexdigest()[:24])
'`,
        expectedOutput: `User1: 2c26b46b68ffc68ff99b453c... (متطابقتين!)
User2: 2c26b46b68ffc68ff99b453c... (متطابقتين!)`,
        explanation:
          'تطابق البصمتين بيكشف للمهاجم فورًا المستخدمين اللي بيشاركوا نفس الباسورد وبيخلي هجوم Rainbow Tables سهل جدًا.',
      },
      {
        title: 'أضف Salt عشوائي باستخدام scrypt ولاحظ الاختلاف والزمن',
        instruction:
          'استخدم os.urandom(16) مع hashlib.scrypt المدمجة في Python وقيس الوقت اللي خدته.',
        command: `python3 -c '
import hashlib, os, time
p = b"Password123!"
for user in ("User1", "User2"):
    salt = os.urandom(16)
    t0 = time.perf_counter()
    dk = hashlib.scrypt(p, salt=salt, n=16384, r=8, p=1)
    ms = (time.perf_counter() - t0) * 1000
    print(f"{user} ({ms:.1f} ms): salt={salt.hex()[:8]} hash={dk.hex()[:16]}")
'`,
        expectedOutput: `User1 (35.0 ms): salt=9a4f12b8 hash=...
User2 (34.2 ms): salt=3e8c71d2 hash=...`,
        explanation:
          'البصمتين اختلفوا تمامًا بفضل Salt العشوائي الفريد لكل مستخدم، وكمان استغرق الحساب عشرات المللي ثانية بدل الميكروثانية — يعني تخمين ملايين الكلمات بقى بطيء ومكلف جدًا على المهاجم.',
      },
      {
        title: 'اختبر قاعدة المقارنة الآمنة في المشاريع الحقيقية',
        instruction:
          'في تطبيقات الإنتاج استخدم دائمًا Argon2id (عبر argon2-cffi أو @node-rs/argon2) أو bcrypt، ودايمًا قارن البصمات بـ hmac.compare_digest لمنع Timing Attacks.',
        command: `import hmac
# صح:
hmac.compare_digest(computed_hash, stored_hash)`,
        expectedOutput: `مقارنة بزمن ثابت لا تكشف عدد الحروف المطابقة.`,
        explanation:
          'ممنوع تخزن الباسورد كنص عادي (Plaintext) أو مشفر بمفتاح قابل للعكس (Encryption) أو بـ MD5/SHA-1/SHA-256 منفرد.',
      },
    ],
    commonMistake:
      'إنك تحط Salt واحد ثابت لكل المستخدمين داخل الكود (Pepper فقط من غير Salt فريد لكل حساب).',
  },
  'm8-l3': {
    goal: 'هتتعلم تفحص شهادة HTTPS/TLS لأي موقع من المتصفح ومن سطر الأوامر، وتقرأ تاريخ الانتهاء والجهة المصدرة (CA) وإصدار TLS الفعلي.',
    whereToPractice: 'متصفح Chrome/Edge + Terminal (أمر openssl).',
    steps: [
      {
        title: 'افحص الشهادة من داخل المتصفح',
        instruction:
          'افتح أي موقع HTTPS ← اضغط أيقونة الإعدادات/القفل على يسار شريط العنوان ← Connection is secure ← Certificate is valid.',
        command: `Browser -> Site info icon -> Connection is secure -> Certificate is valid`,
        expectedOutput: `Issued To (CN/SAN)، Issued By (مثل DigiCert أو Let's Encrypt)، وتاريخ Valid From / To.`,
        explanation:
          'لازم النطاق اللي في شريط العنوان يكون موجود جوه Subject Alternative Name (SAN)، والجهة المصدرة تكون CA موثوقة، وتكون الشهادة غير منتهية.',
      },
      {
        title: 'افحص إصدار البروتوكول وسلسلة الثقة بـ OpenSSL',
        instruction:
          'شغّل الأمر اللي تحت على example.com عشان تشوف شهادة TLS الحقيقية اللي السيرفر بيبعتها.',
        command: `echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates`,
        expectedOutput: `subject=CN = *.example.com
issuer=C = US, O = DigiCert Inc, ...
notBefore=...
notAfter=...`,
        explanation:
          'الأمر -servername بيبعت SNI (اسم الموقع) عشان السيرفر يرد بالشهادة الصح، وبعدها | openssl x509 بيطلع لك الملخص الصافي من غير ضوضاء.',
      },
      {
        title: 'تحقق من دعم TLS 1.3',
        instruction:
          'اطلب صراحة التفاوض بـ -tls1_3 وتأكد من قبول الاتصال.',
        command: `echo | openssl s_client -connect example.com:443 -servername example.com -tls1_3 2>/dev/null | grep -E "Protocol|Cipher"`,
        expectedOutput: `    Protocol  : TLSv1.3
    Cipher    : TLS_AES_256_GCM_SHA384`,
        explanation:
          'أي سيرفر لسه بيقبل TLS 1.0 أو 1.1 بيُعد إعداد ضعيف ويجب تعطيله والاعتماد على TLS 1.2 أو TLS 1.3 فقط.',
      },
    ],
    commonMistake:
      'الاعتقاد إن علامة القفل HTTPS معناها الموقع "آمن ومش نصّاب"؛ القفل معناه فقط إن الاتصال مشفر، ومواقع التصيد بتستخدم شهادات مجانية عادي جدًا!',
  },
  'm9-l1': {
    goal: 'هتتعلم تفتح أدوات المطور DevTools و curl عشان تفحص طلب HTTP كامل وتتأكد من أمان الكوكيز ورؤوس الأمان (Security Headers).',
    whereToPractice: 'المتصفح (اضغط F12) + Terminal بأمر curl.',
    steps: [
      {
        title: 'اعرض Headers الاستجابة عبر curl',
        instruction:
          'نفّذ curl -sI على موقع حقيقي (أو موقعك التجريبي المحلي) واقرأ السطر الأول وقائمة الرؤوس.',
        command: `curl -sI https://example.com`,
        expectedOutput: `HTTP/2 200
content-type: text/html; charset=UTF-8
strict-transport-security: max-age=31536000`,
        explanation:
          'الفلاج -s بيخفي شريط التحميل و -I بيطلب Headers فقط من غير جسم الصفحة.',
      },
      {
        title: 'دقّق وجود 4 رؤوس أمان أساسية',
        instruction:
          'ابحث في رد أي موقع بتراجعه عن الأربعة دول:',
        command: `Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY   (أو frame-ancestors 'none' جوه CSP)`,
        expectedOutput: `حماية من SSL Stripping وXSS وMIME Sniffing وClickjacking.`,
        explanation:
          'كل Header بيقفل فئة هجوم كاملة في المتصفح بسطر إعداد واحد على السيرفر.',
      },
      {
        title: 'افحص كوكي الجلسة داخل DevTools (F12)',
        instruction:
          'اضغط F12 في المتصفح ← تبويب Application (أو Storage) ← Cookies ← اختار الموقع وشوف أعمدة HttpOnly و Secure و SameSite.',
        command: `Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax`,
        expectedOutput: `علامة صح أمام HttpOnly و Secure وقيمة Lax أو Strict أمام SameSite.`,
        explanation:
          'HttpOnly يمنع JavaScript (وXSS) من قراءة الكوكي. Secure يمنع إرسالها عبر HTTP غير المشفر. SameSite يقلل خطر هجمات CSRF.',
      },
    ],
    commonMistake:
      'إنك تخزن Session/Auth Token جوه localStorage مع تطبيق عرضة لـ XSS؛ أي سطر JS خبيث يقدر يقرأه فورًا بخلاف كوكي HttpOnly.',
  },
  'm9-l2': {
    goal: 'هتتعلم تراجع كود Backend حقيقي لاكتشاف ثغرة IDOR (A01:2025) وتصلحها، وتفحص تبعيات مشروعك ضد ثغرات Supply Chain (A03:2025).',
    whereToPractice: 'Terminal + محرر نصوص (فحص كودك الخاص أو مشروع تدريبي).',
    steps: [
      {
        title: 'اكتشف وصلّح ثغرة IDOR في استعلام جلب الفواتير',
        instruction:
          'قارن الكود المصاب (تحته) بالكود الآمن، ولاحظ الفرق في شرط WHERE:',
        command: `# مصاب (Broken Access Control - IDOR):
SELECT * FROM invoices WHERE id = ?

# آمن (يربط المورد بالمستخدم المسجّل حاليًا):
SELECT * FROM invoices WHERE id = ? AND owner_id = ?`,
        expectedOutput: `رفض طلب المستخدم 42 إذا حاول تغيير الرابط إلى /invoices/105 المملوك لمستخدم آخر.`,
        explanation:
          'المصادقة (إن المستخدم مسجل دخول) لا تكفي! لازم تتحقق في السيرفر إن صاحب الجلسة هو نفسه مالك المورد قبل إرجاع أي بيانات.',
      },
      {
        title: 'طبّق حماية SSRF على أي رابط يرسله المستخدم',
        instruction:
          'لو السيرفر بيجلب رابط URL يبعته المستخدم، تحقق الأول من البروتوكول والنطاق عبر Allowlist وامنع العناوين الداخلية:',
        command: `allowed_hosts = {"cdn.example.com", "images.example.com"}
# ارفض فورًا: 127.0.0.1 , localhost , 10.0.0.0/8 , 169.254.169.254`,
        expectedOutput: `منع المهاجم من استخدام سيرفرك لقراءة خدمة Cloud Metadata الداخلية (169.254.169.254).`,
        explanation:
          'ثغرة SSRF أصبحت مدمجة تحت A01:2025 في OWASP Top 10:2025 لخطورتها العالية في بيئات السحابة.',
      },
      {
        title: 'افحص مكتبات مشروعك ضد ثغرات A03 Supply Chain',
        instruction:
          'في أي مجلد مشروع Node.js خاص بيك، شغّل npm audit لقراءة الثغرات المعروفة في الحزم الخارجية.',
        command: `npm audit --omit=dev`,
        expectedOutput: `تقرير يوضح أسماء الحزم المصابة وشدتها (Moderate/High/Critical) وإصدار التحديث الآمن.`,
        explanation:
          'المكتبات الخارجية المليانة ثغرات أو المزيفة (Typosquatting) هي أحد أخطر مسارات الاختراق الحديثة — راجعها دوريًا وحدّثها.',
      },
    ],
    commonMistake:
      'الاعتماد على إخفاء رقم ID في الواجهة (Frontend) أو استخدام UUID فقط كبديل عن فحص الصلاحية الفعلي في السيرفر (Server-Side Authorization).',
  },
  'm9-l3': {
    goal: 'هتتعلم بنفسك على جهازك تنفذ هجوم SQL Injection على قاعدة بيانات SQLite تدريبية وتشوف بعينك إزاي Parameterized Query بتقفله تمامًا.',
    whereToPractice: 'Terminal باستخدام python3 الجاهز (بيئة آمنة 100% محلية على جهازك فقط).',
    steps: [
      {
        title: 'جرّب الكود المصاب (String Formatting) بحمولة الاختبار',
        instruction:
          'شغّل السكربت ده محليًا — لاحظ إزاي دمج المدخل مباشرة في نص SQL سمح بتجاوز كلمة السر:',
        command: `python3 -c '
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users(name TEXT, pass TEXT)")
con.execute("INSERT INTO users VALUES (\"admin\", \"SuperSecret!\")")
user_input = "admin\" OR \"1\"=\"1"
bad_sql = f"SELECT name FROM users WHERE name = \"{user_input}\" AND pass = \"wrong\""
print("BAD SQL:", bad_sql)
print("RESULT:", con.execute(bad_sql).fetchall())
'`,
        expectedOutput: `RESULT: [('admin',)]   <-- اختراق كامل بدون معرفة كلمة السر!`,
        explanation:
          'لأن المدخل اتحط كنص جوه جملة SQL، المفسّر اعتبر OR "1"="1" أمرًا برمجيًا دايمًا صح فتجاهل شرط كلمة السر.',
      },
      {
        title: 'صلّح الكود بـ Parameterized Query (Prepared Statement)',
        instruction:
          'بدّل f-string بعلامات الاستفهام (?, ?) وابعت المدخلات في Tuple منفصل.',
        command: `python3 -c '
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users(name TEXT, pass TEXT)")
con.execute("INSERT INTO users VALUES (\"admin\", \"SuperSecret!\")")
user_input = "admin\" OR \"1\"=\"1"
good_sql = "SELECT name FROM users WHERE name = ? AND pass = ?"
print("RESULT:", con.execute(good_sql, (user_input, "wrong")).fetchall())
'`,
        expectedOutput: `RESULT: []   <-- تم صد الحقن بالكامل!`,
        explanation:
          'الاستعلام المعلمي بيفصل الكود عن البيانات تمامًا؛ قاعدة البيانات بتدور على مستخدم اسمه الحرفي "admin OR 1=1" فبترفض الدخول.',
      },
      {
        title: 'امنع XSS في الواجهة بـ textContent بدل innerHTML',
        instruction:
          'في JavaScript دايمًا استخدم textContent لعرض أي نص قادم من المستخدم، وتجنب innerHTML مع البيانات غير الموثوقة:',
        command: `// خطر (ينفذ السكربت):
el.innerHTML = userInput;
// آمن (يعرض النص حرفيًا ككلام فقط):
el.textContent = userInput;`,
        expectedOutput: `تحييد أي وسوم <script> أو onerror= وتحويلها لنص عادي.`,
        explanation:
          'الفكرة واحدة في SQLi وXSS وCommand Injection: افصل دائمًا الأوامر عن بيانات المستخدم (Separation of Code and Data).',
      },
    ],
    commonMistake:
      'محاولة منع SQLi بعمل replace لكلمة SELECT أو علامة الاقتباس يدويًا (Blacklist) بدل استخدام Parameterized Queries / ORM الآمن.',
  },
  'm9-l4': {
    goal: 'هتتعلم تفحص كود تطبيقي أوتوماتيكيًا بأسلوب SAST وتتأكد من إخفاء Stack Traces وأخطاء A10:2025 قبل نشر الموقع.',
    whereToPractice: 'Terminal + مراجعة معالج الأخطاء (Error Handler) في كودك.',
    steps: [
      {
        title: 'ابحث يدويًا عن أشهر الأنماط الخطرة في كود مشروعك',
        instruction:
          'استخدم grep للبحث عن دوال خطرة زي eval أو innerHTML أو shell=True جوه مجلد src الخاص بيك (أسلوب SAST سريع).',
        command: `grep -rnE "eval\\(|dangerouslySetInnerHTML|innerHTML\\s*=|shell=True" src/`,
        expectedOutput: `قائمة بأرقام الأسطر والملفات اللي محتاجة مراجعة فورية (أو ناتج فاضي لو الكود نظيف).`,
        explanation:
          'أدوات SAST الاحترافية زي Semgrep و Bandit بتعمل نفس الفكرة بس بذكاء AST أعمق وبتشتغل تلقائيًا داخل CI/CD.',
      },
      {
        title: 'صلّح معالجة الأخطاء (A10:2025 Mishandling of Exceptional Conditions)',
        instruction:
          'قارن رد الخطأ اللي بيسرب مسارات السيرفر (خطر) برد الخطأ الآمن:',
        command: `# خطر (يسرب Stack Trace وبنية قاعدة البيانات):
{"error": "psycopg2.OperationalError at /app/db.py line 42 ..."}

# آمن (رسالة عامة للمستخدم + التفاصيل جوه Server Logs فقط):
{"error": "حدث خطأ مؤقت، يرجى المحاولة لاحقًا", "refId": "ERR-9f31"}`,
        expectedOutput: `عدم كشف أسماء الجداول أو إصدارات المكتبات للمهاجم.`,
        explanation:
          'المهاجم بيعتمد على رسائل الخطأ المفصلة عشان يرسم خريطة السيرفر قبل ما يهاجم.',
      },
      {
        title: 'طبّق مبدأ Fail-Closed في فحص الصلاحيات',
        instruction:
          'تأكد إن لو خدمة التحقق من الهوية تعطّلت أو رمت Exception، النظام يرفض الطلب (Deny) مش يمرره!',
        command: `try {
  return checkPermission(user, resource);
} catch {
  return false; // Fail-Closed (آمن)
}`,
        expectedOutput: `عدم فتح أي ثغرة صلاحيات وقت الأعطال المفاجئة.`,
        explanation:
          'A10:2025 جديد في OWASP Top 10:2025 وبيركز على السلوك الآمن وقت حدوث أخطاء غير متوقعة.',
      },
    ],
    commonMistake:
      'تشغيل السيرفر بوضع DEBUG=True أو إرجاع err.stack للعميل في بيئة الإنتاج (Production).',
  },
  'm10-l1': {
    goal: 'هتتعلم تقرأ سياسة Cloud IAM بصيغة JSON، تكتشف الصلاحيات الواسعة الخطرة (Wildcards *)، وتعيد كتابتها بمبدأ Least Privilege.',
    whereToPractice: 'قراءة وتعديل ملف JSON محليًا (وتطبيقه لاحقًا على AWS / Azure / GCP).',
    steps: [
      {
        title: 'اكتشف الخطر في سياسة IAM JSON المفتوحة',
        instruction:
          'بص على السطرين "Action" و "Resource" في السياسة دي واسأل نفسك: السكربت ده محتاج كل ده فعلًا؟',
        command: `{
  "Effect": "Allow",
  "Action": "s3:*",
  "Resource": "*"
}`,
        expectedOutput: `ثغرة خطيرة: تمنح قراءة وحذف وتغيير صلاحيات كل Buckets في الحساب كله!`,
        explanation:
          'الرمز * يعني "كل حاجة". لو مفتاح السكربت اتسرب في GitHub، المهاجم هيمسح أو يسرق كل ملفات الشركة السحابية في ثواني.',
      },
      {
        title: 'أعد كتابة السياسة بمبدأ Least Privilege',
        instruction:
          'اقصر الفعل على القراءة فقط (GetObject) واقصر المورد على مجلد الفواتير المحدد فقط:',
        command: `{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::company-invoices/2025/*"
}`,
        expectedOutput: `حتى لو اتسرب المفتاح، لا يقدر المهاجم يمسح أي ملف ولا يقرأ Buckets تانية.`,
        explanation:
          'تطبيق Least Privilege على مستوى Cloud IAM هو أهم خط دفاع في السحابة طبقًا لنموذج Shared Responsibility.',
      },
      {
        title: 'طبّق 3 إعدادات أساسية لتأمين أي Storage Bucket',
        instruction:
          'قبل حفظ أي بيانات عملاء، تأكد من تفعيل التلاتة دول:',
        command: `1. Block Public Access: ON
2. Encryption at Rest: Enabled (AES-256 / KMS)
3. Access Logging + Versioning: Enabled`,
        expectedOutput: `منع تسريب البيانات نتيجة غلط صلاحية Public Read.`,
        explanation:
          'مزود السحابة بيأمن الداتا سنتر، لكن إعدادات IAM وإغلاق Buckets مسؤوليتك أنت بالكامل.',
      },
    ],
    commonMistake:
      'استخدام حساب Root في الشغل اليومي على السحابة من غير MFA أو منح أدوار Admin لمطورين أو خوادم تطبيقات.',
  },
  'm10-l2': {
    goal: 'هتتعلم تراجع ملف Dockerfile سطر بسطر وتصلّح 3 أخطاء أمنية شائعة عشان الحاوية متشتغلش بصلاحيات root وميكونش فيها ثغرات.',
    whereToPractice: 'أي محرر نصوص + أداة Docker و Trivy (لو مثبتة عندك).',
    steps: [
      {
        title: 'راجع Dockerfile المصاب واكتشف الأخطاء',
        instruction:
          'حدد 3 مشاكل في الملف التالي: الإصدار، المستخدم، والملفات المنسوخة:',
        command: `FROM node:latest
WORKDIR /app
COPY . .
CMD ["node", "server.js"]`,
        expectedOutput: `1) :latest غير مثبت | 2) بيعمل COPY لـ .env و .git | 3) شغال بـ root!`,
        explanation:
          'تشغيل التطبيق بـ root داخل الحاوية بيضاعف خطورة أي اختراق (Container Escape).',
      },
      {
        title: 'اكتب النسخة المحصّنة (Hardened Dockerfile)',
        instruction:
          'ثبّت إصدار صغير (alpine)، ضيف .dockerignore لملفات الأسرار، وشغّل التطبيق بمستخدم غير root:',
        command: `FROM node:22-alpine
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --chown=app:app src/ ./src/
USER app
CMD ["node", "src/server.js"]`,
        expectedOutput: `صورة أصغر حجمًا، تبعيات نظيفة، وصلاحية مستخدم محدود فقط.`,
        explanation:
          'السطر USER app بيضمن إن أي عملية داخل الحاوية تشتغل بصلاحيات محدودة حتى لو تم استغلال ثغرة في التطبيق.',
      },
      {
        title: 'افحص الصورة بـ Trivy قبل نشرها',
        instruction:
          'لما تثبّت Docker و Trivy شغّل الأمر ده لكشف الثغرات الحرجة (CRITICAL/HIGH) داخل الصورة:',
        command: `trivy image --severity HIGH,CRITICAL my-app:1.0`,
        expectedOutput: `جدول بالثغرات المكتشفة (CVE) وإصدار الحزمة اللي فيها الإصلاح.`,
        explanation:
          'الفحص المبكر داخل CI/CD بيمنع وصول صور Docker مصابة لخوادم الإنتاج.',
      },
    ],
    commonMistake:
      'وضع كلمة السر أو API Key داخل أمر ENV في Dockerfile أو تمريرها كـ ARG — بتفضل محفوظة في طبقات الصورة لأي حد يشغل docker history!',
  },
  'm10-l3': {
    goal: 'هتتعلم تفحص مستودع Git محليًا بحثًا عن أسرار متسربة (API keys/passwords) وتعمل .gitignore و .env.example بالطريقة الصح.',
    whereToPractice: 'Terminal جوه أي مشروع Git عندك.',
    steps: [
      {
        title: 'تأكد إن ملفات الأسرار ممنوعة في .gitignore',
        instruction:
          'راجع محتوى .gitignore واتأكد إن .env وأي ملفات مفاتيح خاصة (*.pem, *.key) مضافة فيه قبل أي git add .',
        command: `grep -E "^\\.env|\\*\\.key|\\*\\.pem" .gitignore || echo "تحذير: أضف قواعد تجاهل الأسرار!"`,
        expectedOutput: `.env
*.key
*.pem`,
        explanation:
          'حماية .env تبدأ قبل أول Commit لأن أي سر يدخل تاريخ Git بيفضل قابل للاسترجاع حتى لو مسحته في Commit جديد!',
      },
      {
        title: 'دور في تاريخ Git على مفاتيح متسربة بالخطأ',
        instruction:
          'استخدم git grep (أو أداة gitleaks الاحترافية) للبحث عن أنماط كلمات سر ومفاتيح داخل المشروع.',
        command: `git grep -nE "(API_KEY|SECRET_KEY|PASSWORD)\\s*=" -- ':!.env.example'`,
        expectedOutput: `أي سطر مكتوب فيه سر مباشر داخل الكود (أو فاضي لو مشروعك نظيف).`,
        explanation:
          'في الشركات بيتم تشغيل أداة Gitleaks تلقائيًا في كل Pull Request لرفض أي كود فيه مفاتيح سرية.',
      },
      {
        title: 'جهّز .env.example كبديل آمن للتوثيق',
        instruction:
          'بدل رفع القيم الحقيقية، اكتب فقط أسماء المتغيرات مع قيم وهمية واضحة:',
        command: `DB_URL="postgresql://user:pass@localhost:5432/app"
JWT_SECRET="REPLACE_WITH_LONG_RANDOM_SECRET"`,
        expectedOutput: `الفريق يفهم المتغيرات المطلوبة دون تسريب أي سر.`,
        explanation:
          'ولو سر اتسرب فعليًا في Git، الحل الوحيد الصحيح هو إلغاء المفتاح وتوليد واحد جديد (Rotate/Revoke) فورًا — مش مجرد مسح السطر.',
      },
    ],
    commonMistake:
      'رفع .env لـ GitHub ثم حذفه في Commit تاني والظن إن السر اختفى — البوتات بتسرق المفاتيح المكشوفة في ثوانٍ والتاريخ القديم بيحتفظ به.',
  },
  'm11-l1': {
    goal: 'هتتعلم تكتب وتشغّل سكربت Python حقيقي يقرأ ملف سجل سطر بسطر (Streaming) ويطلع أكتر عناوين IP محاولات فشل مع تنبيه تلقائي.',
    whereToPractice: 'Terminal باستخدام python3 (أو VS Code).',
    steps: [
      {
        title: 'أنشئ ملف sample_auth.log للتدريب',
        instruction:
          'احفظ 6 أسطر سجل بسيطة عشان السكربت يحللها فورًا.',
        command: `cat << 'EOF' > sample_auth.log
FAILED 203.0.113.9 admin
FAILED 203.0.113.9 root
FAILED 203.0.113.9 test
FAILED 203.0.113.9 ahmed
SUCCESS 10.0.0.12 sara
FAILED 198.51.100.7 guest
EOF`,
        expectedOutput: `(ينشئ ملف sample_auth.log)`,
        explanation:
          'نبدأ دايمًا بملف صغير معروف النتيجة عشان نتأكد إن السكربت بيحسب صح قبل ما نشغله على ملف سجل حجمه جيجابايت.',
      },
      {
        title: 'اكتب السكربت analyze_logs.py باستخدام Counter',
        instruction:
          'استخدم with open(...) لقراءة سطر واحد في الذاكرة في كل لحظة، و Counter لعد التكرارات.',
        command: `cat << 'EOF' > analyze_logs.py
from collections import Counter

THRESHOLD = 3
fails = Counter()

with open("sample_auth.log", "r", encoding="utf-8") as f:
    for line in f:
        parts = line.strip().split()
        if len(parts) >= 2 and parts[0] == "FAILED":
            fails[parts[1]] += 1

for ip, count in fails.most_common():
    flag = " [ALERT]" if count >= THRESHOLD else ""
    print(f"{ip}: {count} failed attempts{flag}")
EOF`,
        expectedOutput: `(ينشئ ملف analyze_logs.py)`,
        explanation:
          'قراءة الملف بـ for line in f اسمها Streaming — لو الملف حجمه 10 GB مش هيملى الرامات بعكس f.read().',
      },
      {
        title: 'شغّل السكربت وغيّر THRESHOLD',
        instruction:
          'نفّذ الأمر التالي وشوف الناتج؛ بعدين جرّب تغيّر THRESHOLD إلى 2 وتعيد التشغيل.',
        command: `python3 analyze_logs.py`,
        expectedOutput: `203.0.113.9: 4 failed attempts [ALERT]
198.51.100.7: 1 failed attempts`,
        explanation:
          'كده عملت أول أداة أتمتة أمنية حقيقية بتشتغل على ملفات السيرفر وتصدر تنبيه عند تجاوز العتبة.',
      },
    ],
    commonMistake:
      'استخدام f.read().splitlines() على ملف Log ضخم جدًا فيوقف السيرفر بسبب نفاد الذاكرة (Memory Exhaustion).',
  },
  'm11-l2': {
    goal: 'هتتعلم تستخدم Regex مع ipaddress في Python لاستخراج عناوين IPv4 الحقيقية فقط وتصفية الأرقام الوهمية زي 999.999.1.1.',
    whereToPractice: 'Terminal باستخدام python3.',
    steps: [
      {
        title: 'اكتب دالة تستخرج IPs وتتحقق من صحتها',
        instruction:
          'Regex لوحده بيجيب 999.999.999.999 لأنه مجرد أرقام؛ عشان كده بنجمعه مع مكتبة ipaddress القياسية.',
        command: `python3 -c '
import re, ipaddress

text = "Bad: 999.999.1.1 | Good: 203.0.113.45 | Internal: 10.0.0.8 | Text: v1.2.3"
pattern = r"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b"
valid_ips = []
for cand in re.findall(pattern, text):
    try:
        ip = ipaddress.IPv4Address(cand)
        valid_ips.append(str(ip))
    except ValueError:
        pass
print(sorted(set(valid_ips)))
'`,
        expectedOutput: `['10.0.0.8', '203.0.113.45']`,
        explanation:
          'ipaddress.IPv4Address رفض 999.999.1.1 فورًا لأنه خارج النطاق 0–255، و set(...) شالت أي تكرار.',
      },
      {
        title: 'افصل العناوين العامة (Public) عن الداخلية (Private)',
        instruction:
          'أضف شرط not ip.is_private عشان تطلع فقط الـ IoCs الخارجية اللي تستاهل تفحصها على Threat Intelligence.',
        command: `python3 -c '
import ipaddress
for addr in ["10.0.0.8", "192.168.1.5", "203.0.113.45", "198.51.100.7"]:
    ip = ipaddress.IPv4Address(addr)
    print(addr, "-> private?" , ip.is_private)
'`,
        expectedOutput: `10.0.0.8 -> private? True
192.168.1.5 -> private? True
203.0.113.45 -> private? False
198.51.100.7 -> private? False`,
        explanation:
          'فحص if ip.is_global مهم جدًا عشان متبعتش عناوين شبكتك الداخلية لمواقع فحص خارجية.',
      },
      {
        title: 'استخرج بصمات SHA-256 من تقرير حادثة',
        instruction:
          'جرّب النمط القياسي المكون من 64 حرف هيكسادسيمال:',
        command: `r"\\b[a-fA-F0-9]{64}\\b"`,
        expectedOutput: `مطابقة أي SHA-256 Hash وسط تقرير نصي أو رسالة بريد.`,
        explanation:
          'استخدام حدود الكلمة \\b بيمنع التقاط جزء 64 حرف من سلسلة أطول بالغلط.',
      },
    ],
    commonMistake:
      'الاعتماد على Regex فقط بدون التحقق بـ ipaddress، أو كتابة Regex معقد جدًا يسبب بطء شديد وتجميد (ReDoS).',
  },
  'm11-l3': {
    goal: 'هتتعلم تبني مراقب سلامة ملفات (FIM) مصغر بـ Python يقرأ الملفات في chunks ويحفظ بصمات SHA-256 داخل ملف JSON وتقارنه لاحقًا.',
    whereToPractice: 'Terminal باستخدام python3.',
    steps: [
      {
        title: 'احسب SHA-256 بـ Chunks (مناسب للملفات الكبيرة)',
        instruction:
          'استخدم الدالة دي اللي بتقرأ 64KB في كل لفة عشان تحافظ على سرعة وذاكرة الجهاز.',
        command: `cat << 'EOF' > fim_demo.py
import hashlib, json, sys
from pathlib import Path

def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()

target = Path("sample_auth.log")
baseline_file = Path("baseline.json")

if "--init" in sys.argv:
    data = {str(target): sha256_file(target)}
    baseline_file.write_text(json.dumps(data, indent=2))
    print("Baseline saved:", data)
else:
    base = json.loads(baseline_file.read_text())
    current = sha256_file(target)
    status = "OK" if current == base[str(target)] else "MODIFIED!"
    print(json.dumps({"file": str(target), "status": status, "sha256": current}, indent=2))
EOF`,
        expectedOutput: `(ينشئ سكربت fim_demo.py)`,
        explanation:
          'حفظ المخرجات بصيغة JSON منظمة بيخليها جاهزة تدخل مباشرة في SIEM أو أداة أتمتة تانية.',
      },
      {
        title: 'أنشئ البصمة المرجعية (Baseline)',
        instruction:
          'شغّل السكربت مع --init وبعدين افحص الملف مباشرة من غير أي تعديل.',
        command: `python3 fim_demo.py --init
python3 fim_demo.py`,
        expectedOutput: `{"file": "sample_auth.log", "status": "OK", ...}`,
        explanation:
          'الحالة OK معناها مفيش بايت واحد اتغير منذ حفظ المرجع.',
      },
      {
        title: 'عدّل الملف وأعد الفحص لاكتشاف التلاعب',
        instruction:
          'ضيف سطر واحد للملف وشغّل الفحص تاني.',
        command: `echo "TAMPERED LINE" >> sample_auth.log
python3 fim_demo.py`,
        expectedOutput: `{"file": "sample_auth.log", "status": "MODIFIED!", ...}`,
        explanation:
          'كده عملت نموذج مصغر حقيقي لأنظمة File Integrity Monitoring (FIM) اللي بتشتغل في الشركات على ملفات /etc ومجلدات النظام.',
      },
    ],
    commonMistake:
      'قراءة الملف كله جوه الرامات بـ hashlib.sha256(path.read_bytes()) — ده بيقع فورًا مع ملفات النسخ الاحتياطي أو الصور الجنائية الكبيرة.',
  },
  'm11-l4': {
    goal: 'هتتعلم تحمي أي أداة Python من هجوم Path Traversal (../../etc/passwd) ومن Command Injection عند تشغيل أوامر النظام.',
    whereToPractice: 'Terminal باستخدام python3.',
    steps: [
      {
        title: 'اختبر حماية Path Traversal باستخدام resolve() و is_relative_to()',
        instruction:
          'نفّذ الاختبار ده وشوف إزاي الدالة بتسمح بالملف العادي وترفض محاولة الخروج برّه المجلد.',
        command: `python3 -c '
from pathlib import Path

BASE = Path("/tmp/safe_reports").resolve()
def safe_path(user_file: str) -> Path:
    target = (BASE / user_file).resolve()
    if not target.is_relative_to(BASE):
        raise ValueError("Blocked Path Traversal!")
    return target

print("OK:", safe_path("2025/report.txt"))
try:
    safe_path("../../etc/passwd")
except ValueError as e:
    print("BLOCKED:", e)
'`,
        expectedOutput: `OK: /tmp/safe_reports/2025/report.txt
BLOCKED: Blocked Path Traversal!`,
        explanation:
          'resolve() بيفك كل ../ ويطلع المسار الحقيقي النهائي، وبعدها is_relative_to(BASE) بيتأكد إن الناتج لسه محبوس جوه المجلد المسموح فقط.',
      },
      {
        title: 'تجنّب shell=True تمامًا في subprocess',
        instruction:
          'دايمًا ابعت الأمر كقائمة (List) مع shell=False عشان أي حرف خاص زي ; أو && يفضل مجرد نص عادي:',
        command: `import subprocess
# آمن:
subprocess.run(["ls", "-la", target_dir], shell=False, check=True)
# خطر جدًا:
# subprocess.run(f"ls -la {target_dir}", shell=True)`,
        expectedOutput: `إحباط أي محاولة Command Injection مثل target_dir = ".; rm -rf /".`,
        explanation:
          'في وضع shell=False النظام بيشغل البرنامج مباشر من غير ما يفسر رموز الـ Shell.',
      },
      {
        title: 'ثبّت قاعدة التحقق الصريح (Allowlist) قبل التشغيل',
        instruction:
          'أي مدخل من المستخدم لازم يتحقق من النوع والطول والنطاق المسموح (مثلاً regex لأسماء الملفات البسيطة فقط).',
        command: `import re
assert re.fullmatch(r"[a-zA-Z0-9._-]+", "report_01.txt")`,
        expectedOutput: `تمرير الأسماء النظيفة فقط ورفض أي رموز تحكم أو مسافات غريبة.`,
        explanation:
          'التحقق الصارم بالـ Allowlist أقوى دايمًا من محاولة منع رموز معينة بالـ Blacklist.',
      },
    ],
    commonMistake:
      'الاعتماد على str.replace("../", "") لمنع Path Traversal — المهاجم بيتجاوزها بسهولة بكتابة ....// اللي بتتحول لـ ../ بعد الحذف!',
  },
  'm12-l1': {
    goal: 'هتتعلم تنفّذ Workflow التقييم الحقيقي (Alert Triage) اللي بيعمله محلل SOC Tier 1 على أي تنبيه جديد قبل ما يرفعه كحادثة حقيقية.',
    whereToPractice: 'تحليل عملي لسيناريو تنبيه حقيقي (أو داخل منصة TryHackMe / LetsDefend من صفحة الأدوات).',
    steps: [
      {
        title: 'اقرأ حقول التنبيه الـ 5 الأساسية',
        instruction:
          'أول ما يجيلك Alert في SIEM، طلع الخمس حقول دول قبل أي حكم:',
        command: `Alert: Multiple Failed SSH Logins Followed by Success
Time (UTC): 2025-12-23T02:12:04Z
Src IP:     203.0.113.9
Dest Host:  prod-web-01 (10.0.1.20)
User:       deploy_admin (48 failed, then 1 ACCEPTED)`,
        expectedOutput: `تحديد واضح للفاعل، الضحية، الوقت، والنتيجة.`,
        explanation:
          'لاحظ إن التنبيه بيقول "فشل متكرر وبعده نجاح" على سيرفر إنتاج (prod-web-01) الساعة 2 الفجر — ده مختلف تمامًا عن مجرد فشل متوقف.',
      },
      {
        title: 'نفّذ التحقق السريع (Enrichment & Verification)',
        instruction:
          'تحقق من 3 أسئلة محددة: (1) هل الـ IP تابع لشركتنا/VPN ولا خارجي؟ (2) هل فيه Maintenance Window أو اختبار اختراق مصرح بيه؟ (3) إيه الأوامر اللي اتنفذت بعد الدخول؟',
        command: `1. Src IP 203.0.113.9 -> External (غير معروف، خارج جدول VPN)
2. Ticket / Change Log -> لا يوجد أي صيانة مصرح بها
3. Audit Log -> تم تنفيذ curl وتعديل crontab بعد 30 ثانية`,
        expectedOutput: `تصنيف واضح: True Positive — خطورة عالية (High/Critical).`,
        explanation:
          'لو طلع فعليًا موظف مسموح له نسي الباسورد وبعدها دخل من IP المكتب، بيتصنف Benign True Positive أو False Positive وتقفل التذكرة بالتوثيق.',
      },
      {
        title: 'وثّق قرار التصعيد (Escalation Note) باختصار حاد',
        instruction:
          'اكتب 4 سطور واضحة وارفعها لـ Tier 2 أو Incident Response:',
        command: `Verdict: True Positive (Compromised SSH Account)
Host/User: prod-web-01 / deploy_admin
IOC: 203.0.113.9 | Time: 2025-12-23 02:12 UTC
Action Taken: Isolated host alert escalated; recommend password reset & session revoke.`,
        expectedOutput: `بلاغ احترافي بيسمح للفريق الأعلى يبدأ الاحتواء في ثانية واحدة.`,
        explanation:
          'جودة شغل Tier 1 بتتقاس بسرعة ودقة التوثيق مش بالخوف أو التخمين.',
      },
    ],
    commonMistake:
      'قفل التنبيه فورًا باسم False Positive عشان يقلل العدد، أو رفع كل تنبيه بدون ما تجمع السياق (Who / What / When / Where).',
  },
  'm12-l2': {
    goal: 'هتتعلم تكتب استعلام Splunk SPL حقيقي (Correlation Rule) لربط محاولات الفشل المتكررة مع النجاح خلال فترة زمنية قصيرة.',
    whereToPractice: 'تحليل منطق Splunk SPL / Microsoft KQL (وتجربته لاحقًا في TryHackMe SOC Level 1 أو Splunk Free).',
    steps: [
      {
        title: 'ابحث عن أحداث الفشل وجمّعها في Splunk SPL',
        instruction:
          'اقرأ كل جزء بعد علامة | (Pipe) في استعلام Splunk ده:',
        command: `index=auth sourcetype=linux_secure "Failed password"
| stats count AS failed_count BY src_ip, user
| where failed_count >= 10
| sort - failed_count`,
        expectedOutput: `جدول بأعلى عناوين IP والمستخدمين اللي تجاوزوا 10 محاولات فاشلة.`,
        explanation:
          'أول سطر بيحدد الفهرس ونوع السجل والنص. stats count BY بيجمع التكرار، where بيطبق العتبة، و sort - بيرتب تنازلي.',
      },
      {
        title: 'حوّل البحث إلى Correlation Rule (فشل ثم نجاح)',
        instruction:
          'عشان تمسك الاختراق الفعلي مش فقط المحاولات، استخدم transaction أو stats مع values(action):',
        command: `index=auth earliest=-15m
| stats count(eval(action="failure")) AS fails,
        count(eval(action="success")) AS wins
        BY src_ip, user
| where fails >= 10 AND wins >= 1`,
        expectedOutput: `تنبيه عالي الدقة يظهر فقط إذا نجح نفس IP في الدخول بعد 10+ فشل.`,
        explanation:
          'دمج حدثين مترابطين زمنيًا (earliest=-15m) هو جوهر Correlation Rules وبيقلل Alert Fatigue بشكل كبير.',
      },
      {
        title: 'اربط القاعدة بـ SOAR Playbook آمن',
        instruction:
          'بعد إطلاق التنبيه، خطوات الأتمتة المنظمة تكون:',
        command: `1. Enrich IP (VirusTotal / AbuseIPDB API)
2. Create Incident Ticket + Attach Logs
3. Request Human Approval -> Block IP on Firewall / Revoke Session`,
        expectedOutput: `استجابة في ثوانٍ بدل ساعات مع مراجعة بشرية للخطوات الحساسة.`,
        explanation:
          'وجود موافقة بشرية قبل حجب IP يمنع الـ Playbook من حجب عملاء أو بوابة المكتب بالغلط.',
      },
    ],
    commonMistake:
      'تشغيل استعلام من غير تحديد نطاق زمني (earliest/latest) مما يرهق خادم SIEM ويأخر ظهور التنبيهات.',
  },
  'm12-l3': {
    goal: 'هتتعلم تصيغ فرضية Threat Hunting عملية وتفحص مؤشرات تشغيل PowerShell المشفر أو الثبات المشبوه على الطرفيات (Endpoints).',
    whereToPractice: 'تحليل عملي لقواعد Sysmon/EDR (والتطبيق لاحقًا على بيئة Windows/TryHackMe).',
    steps: [
      {
        title: 'اكتب فرضية صيد واضحة (Hunting Hypothesis)',
        instruction:
          'بدل البحث العشوائي، ابدأ بفرضية مبنية على MITRE ATT&CK T1059.001:',
        command: `Hypothesis: "قد يستخدم مهاجم أمر PowerShell مشفر بـ Base64 (-enc / -EncodedCommand) لتشغيل حمولة داخل الذاكرة دون كتابة ملف على القرص."`,
        expectedOutput: `نطاق بحث واضح ومحدد بأداة وEvent ID.`,
        explanation:
          'Threat Hunting استباقي: بتفترض إن المهاجم بالفعل جوه الشبكة وبتدوّر على أثره قبل ما يرن تنبيه جاهز.',
      },
      {
        title: 'صمّم الاستعلام على أحداث إنشاء العمليات (Event 4688 / Sysmon 1)',
        instruction:
          'ابحث عن عملية powershell.exe اللي في CommandLine بتاعها علامة -enc أو Parent Process غير طبيعي زي WINWORD.EXE:',
        command: `EventID IN (1, 4688)
AND Image ENDSWITH "\\powershell.exe"
AND (CommandLine CONTAINS " -enc " OR CommandLine CONTAINS "-EncodedCommand"
     OR ParentImage ENDSWITH "\\winword.exe")`,
        expectedOutput: `عرض أي عملية PowerShell مشبوهة لتفكيك حمولتها Base64 وتحليلها.`,
        explanation:
          'الـ Antivirus التقليدي ممكن يفوّت الهجوم ده لأنه Fileless (بيشتغل في الذاكرة)، أما EDR مع تتبع سلوك العمليات بيمسكه.',
      },
      {
        title: 'حوّل نتيجة الصيد الناجحة إلى قاعدة رصد دائمة',
        instruction:
          'بعد ما تفك ترميز الأمر وتستثني سكربتات الإدارة الشرعية، احفظ الاستعلام كقاعدة SIEM/EDR دائمة تعمل تلقائيًا كل 5 دقائق.',
        command: `base64_str -> CyberChef "From Base64" -> UTF-16LE Decode`,
        expectedOutput: `تحويل نشاط صيد يدوي لمرة واحدة إلى خط دفاع مستمر للشركة.`,
        explanation:
          'PowerShell بيستخدم ترميز UTF-16LE مع -EncodedCommand، عشان كده فك Base64 لوحده بيظهر مسافات بين الحروف لحد ما تختار UTF-16LE.',
      },
    ],
    commonMistake:
      'الاعتماد على Antivirus التوقيعي فقط واعتبار إن "الفحص مطلعش فيروسات" معناه الجهاز نظيف تمامًا.',
  },
  'm13-l1': {
    goal: 'هتتعلم تنفذ قرارات الاستجابة للحوادث بالترتيب الصحيح (NIST/SANS 6 Phases) عند اكتشاف جهاز مصاب بـ Ransomware.',
    whereToPractice: 'مراجعة وتدريب عملي على قائمة قرارات الاستجابة (Incident Playbook).',
    steps: [
      {
        title: 'الاحتواء الفوري (Containment) من غير ما تمسح الأدلة',
        instruction:
          'أول رد فعل لو جهاز بيشتبه إن فيه Ransomware أو Malware نشط:',
        command: `1. افصل الشبكة فورًا (Wi-Fi/Ethernet أو Isolate Host من EDR)
2. لا تقفل الجهاز (Do NOT Power Off!) عشان تحافظ على ذاكرة RAM والأدلة المتطايرة
3. عطّل الحساب المخترق واسحب جلسات الدخول (Revoke Sessions)`,
        expectedOutput: `إيقاف انتشار التشفير لباقي الأجهزة مع بقاء الأدلة الجنائية سليمة.`,
        explanation:
          'فصل الشبكة أهم من إغلاق الكهرباء؛ لو عملت Shut Down هتخسر مفاتيح التشفير أو العمليات النشطة جوه الرامات.',
      },
      {
        title: 'الاستئصال والاستعادة الآمنة (Eradication & Recovery)',
        instruction:
          'متعملش Restore من Backup قبل ما تعرف نقطة الدخول الأولى وتقفلها:',
        command: `1. حدد سبب الدخول (Phishing / Exposed RDP / Unpatched CVE)
2. أصلح الثغرة وغيّر كلمات السر والمفاتيح
3. امسح الجهاز/أعد تثبيت النظام Clean Rebuild
4. استعد من Offline Backup نظيفة وراقب السيرفر 72 ساعة`,
        expectedOutput: `استعادة التشغيل بدون رجوع المهاجم من نفس الثغرة.`,
        explanation:
          'لو استعدت النسخة الاحتياطية ونفس الثغرة لسه مفتوحة، المهاجم هيرجع يشفرها تاني في نفس اليوم.',
      },
      {
        title: 'الدروس المستفادة (Lessons Learned)',
        instruction:
          'بعد إغلاق الحادثة، اكتب 3 إجراءات تحسين بموعد ومالك مسؤول (مثلاً: تفعيل MFA، إغلاق RDP من الإنترنت، اختبار Restore شهريًا).',
        command: `Action | Owner | Due Date | Status`,
        expectedOutput: `رفع جاهزية الشركة وتقليل وقت الاستجابة في أي حادثة مستقبلية.`,
        explanation:
          'الهدف من مرحلة Lessons Learned مش لوم الأفراد، بل سد الثغرة التقنية والإجرائية للأبد.',
      },
    ],
    commonMistake:
      'عمل Format سريع أو Restart للجهاز المصاب قبل جمع الأدلة، أو التفاوض مع المهاجم ودفع فدية بدون خطة.',
  },
  'm13-l2': {
    goal: 'هتتعلم تجمع أدلة حيّة من جهاز Linux بالترتيب الصحيح للتطاير (Order of Volatility) وتوثّقها فورًا ببصمة SHA-256.',
    whereToPractice: 'Terminal على Ubuntu / WSL (تطبيق تدريبي آمن على مجلد ~/ir-evidence).',
    steps: [
      {
        title: 'اعمل مجلد أدلة منفصل وسجّل التوقيت بـ UTC',
        instruction:
          'دايمًا استخدم توقيت UTC في التحقيق عشان تطابق السجلات بين سيرفرات في دول مختلفة.',
        command: `mkdir -p ~/ir-evidence && cd ~/ir-evidence
date -u > timestamp_utc.txt
cat timestamp_utc.txt`,
        expectedOutput: `Mon Dec 23 12:30:10 UTC 2025`,
        explanation:
          'تثبيت ساعة UTC من أول لحظة بيضمن بناء Timeline دقيق من غير خلط بين توقيت القاهرة والوقت العالمي.',
      },
      {
        title: 'اجمع البيانات الأكثر تطايرًا الأول (RAM/Network → Processes → Files)',
        instruction:
          'نفّذ جمع الاتصالات النشطة، ثم العمليات الشغالة، ثم آخر الدخول:',
        command: `ss -tunap > active_connections.txt 2>&1
ps auxwwf > running_processes.txt
last -n 20 > recent_logins.txt`,
        expectedOutput: `3 ملفات نصية توثق حالة النظام الحالية قبل أي إعادة تشغيل.`,
        explanation:
          'طبقًا لـ RFC 3227، لو طفيت الجهاز الاتصالات والعمليات في RAM بتختفي للأبد، بينما الملفات على القرص ثابتة.',
      },
      {
        title: 'وثّق سلامة كل دليل بـ SHA-256 وتحقق منه',
        instruction:
          'ولّد ملف بصمات لكل الأدلة وارجع اختبره فورًا.',
        command: `sha256sum timestamp_utc.txt active_connections.txt running_processes.txt recent_logins.txt > EVIDENCE.sha256
sha256sum -c EVIDENCE.sha256`,
        expectedOutput: `timestamp_utc.txt: OK
active_connections.txt: OK
running_processes.txt: OK
recent_logins.txt: OK`,
        explanation:
          'إثبات التطابق عبر SHA-256 هو اللي بيثبت قانونيًا وفنيًا إن الأدلة متلعبش فيها بعد لحظة الجمع.',
      },
    ],
    commonMistake:
      'العمل والتحليل مباشرة على القرص الأصلي (Original Evidence) بدل أخذ صورة Bit-for-Bit (Forensic Image) والعمل على نسخة فقط!',
  },
  'm13-l3': {
    goal: 'هتتعلم تعبّي بطاقة سلسلة الحيازة (Chain of Custody) وترتب أحداث حادثة رقمية على خط زمني موحد بتوقيت UTC.',
    whereToPractice: 'إنشاء ملف توثيق منظم (Markdown أو CSV) باستخدام أي محرر نصوص.',
    steps: [
      {
        title: 'أنشئ سجل Chain of Custody حقيقي لعنصر دليل',
        instruction:
          'أي دليل رقمي (فلاشة، صورة قرص، ملف PCAP) لازم يمشي معاه السجل ده دون أي فجوة زمنية:',
        command: `Evidence ID:  EVD-2025-001
Description:  Forensic image of laptop-fin-07 (256GB NVMe)
SHA-256:      e3b0c442... (verify on every handoff)
Collected By: Ahmed Adel | 2025-12-23T12:15Z | Stored: Locked Safe #2
Transferred:  [Date UTC] | From: ___ | To: ___ | Reason: Analysis`,
        expectedOutput: `سجل قانوني متكامل يوثق من لمس الدليل وإمتى وليه.`,
        explanation:
          'أي فجوة في Chain of Custody (مثل تسليم الدليل دون توقيع وبصمة مطابقة) ممكن تسقط الدليل كله في المحكمة أو التحقيق الرسمي.',
      },
      {
        title: 'وحّد التوقيت وابنِ Forensic Timeline',
        instruction:
          'رتب الأحداث من أقدم حدث لأحدث حدث بتوقيت UTC مع ذكر المصدر لكل سطر:',
        command: `UTC Timestamp        | Source        | Event Summary
2025-12-23 09:01:12Z | Email Header  | Phishing email with invoice.xlsm received
2025-12-23 09:03:40Z | Sysmon ID 1   | WINWORD.EXE spawned powershell.exe -enc
2025-12-23 09:04:05Z | Firewall Log  | Outbound TCP 443 to 198.51.100.45`,
        expectedOutput: `تسلسل سببي واضح يربط الإيميل بالتشغيل بالاتصال الخارجي.`,
        explanation:
          'الخط الزمني بيجيب إجابة السؤال الأهم للإدارة: المهاجم دخل إمتى؟ قعد قد إيه؟ وعمل إيه بالترتيب؟',
      },
      {
        title: 'استخدم أداة Autopsy على نسخة (Working Copy) فقط',
        instruction:
          'لما تفتح صورة قرص جوه Autopsy، اختار Create New Case ← Add Data Source ← اختر ملف الصورة .E01/.dd (النسخة، ليس الأصلي) واتحقق من Hash عند الاستيراد.',
        command: `Autopsy -> New Case -> Add Data Source -> Disk Image -> Verify Hash`,
        expectedOutput: `تصفح الملفات المحذوفة وTimeline دون تعديل بايت واحد على الدليل الأصلي.`,
        explanation:
          'برامج التحليل الجنائي بتفتح الأدلة للقراءة فقط (Read-Only) لضمان سلامة الأدلة.',
      },
    ],
    commonMistake:
      'خلط أوقات من مناطق زمنية مختلفة (مثل UTC مع توقيت جهاز الضحية المحلي +02:00) فيظهر إن السبب حصل بعد النتيجة!',
  },
  'm13-l4': {
    goal: 'هتتعلم تكتب تقرير حادثة أمنية احترافي يقنع المدير (Executive Summary) ويفيد المهندس التقني (Technical Findings) وتفصل الحقائق عن الاستنتاجات.',
    whereToPractice: 'تحرير نموذج Markdown جاهز لحفظه في بورتفوليو GitHub الخاص بيك.',
    steps: [
      {
        title: 'اكتب ملخصًا تنفيذيًا من 4 جمل فقط بدون مصطلحات معقدة',
        instruction:
          'المدير عايز يعرف 4 حاجات: إيه حصل؟ إيه الأثر؟ هل اتاحتوت؟ إيه الخطوة الجاية؟',
        command: `Executive Summary:
بتاريخ 23 ديسمبر 2025، تم رصد دخول غير مصرح به لحساب deploy_admin عبر SSH على سيرفر prod-web-01.
تم عزل السيرفر وإلغاء الجلسات خلال 18 دقيقة دون وجود دليل على تسريب قاعدة بيانات العملاء.
السبب الجذري هو السماح بتسجيل الدخول بكلمة مرور بدون MFA على منفذ SSH مفتوح للإنترنت.
تم إغلاق المنفذ خلف VPN وتفعيل المفاتيح فقط، وجارٍ مراجعة بقية الخوادم.`,
        expectedOutput: `ملخص واضح يُقرأ في 30 ثانية ومفهوم لغير التقنيين.`,
        explanation:
          'المبالغة في التفاصيل التقنية جوه الملخص التنفيذي بتضيع قرار الإدارة في وقت الأزمة.',
      },
      {
        title: 'افصل بوضوح بين الحقائق (Facts) والاستنتاجات (Assumptions)',
        instruction:
          'ممنوع تكتب ظنّك وكأنه حقيقة مؤكدة في التقرير!',
        command: `Fact:       سجل auth.log يثبت 48 محاولة فاشلة ثم نجاح من 203.0.113.9 في 02:12 UTC.
Assessment: يُرجح أن الهجوم من نوع Brute Force لغياب Rate Limiting (مع توضيح حدود الرؤية).`,
        expectedOutput: `تقرير موضوعي دقيق يصمد أمام المراجعة القانونية والتقنية.`,
        explanation:
          'كتابة "لم نرَ دليلًا على تسريب" أدق مهنيًا من الجزم بـ "نؤكد 100% عدم حدوث تسريب" لو في فجوة في السجلات.',
      },
      {
        title: 'أنهِ التقرير بملحق IoCs وتوصيات مرقّمة',
        instruction:
          'حط جدول IoCs القابل للاستخدام في Firewall/SIEM ثم توصيات بـ Owner و Deadline.',
        command: `IOCs: 203.0.113.9 (IPv4) | SHA-256: <hash>
Recommendations:
1. Restrict TCP/22 to VPN (Immediate - Infra Team)
2. Enforce SSH Keys + Fail2ban (Within 48h - SysAdmin)`,
        expectedOutput: `تقرير جاهز للتنفيذ والمتابعة ومناسب تمامًا لعرضه في ملف أعمالك (Portfolio).`,
        explanation:
          'الفرق بين متدرب ومحلل محترف بيبان جدًا في وضوح وجودة تقارير الحوادث اللي بيكتبها.',
      },
    ],
    commonMistake:
      'الكتابة العاطفية أو إطلاق أحكام غير مدعومة بدليل، أو نسيان إرفاق توقيت UTC وقائمة IoCs داخل التقرير.',
  },
  'm14-l1': {
    goal: 'هتتعلم تحسب مخاطرة مالية حقيقية بمعادلات SLE و ALE وتختار ضابط الحماية المناسب اقتصاديًا بالورقة والقلم (أو Python).',
    whereToPractice: 'Terminal باستخدام python3 (أو آلة حاسبة).',
    steps: [
      {
        title: 'احسب SLE و ALE لسيرفر شركة حقيقي',
        instruction:
          'نفترض إن قيمة الأصل (AV) = 200,000 جنيه، لو حصلت حادثة هتتلف 30% من قيمته (EF = 0.30)، وبتتكرر مرة كل سنتين (ARO = 0.5). احسب:',
        command: `python3 -c '
AV = 200000   # Asset Value
EF = 0.30     # Exposure Factor
ARO = 0.5     # Annualized Rate of Occurrence
SLE = AV * EF # Single Loss Expectancy
ALE = SLE * ARO # Annualized Loss Expectancy
print(f"SLE = {SLE:,.0f} EGP")
print(f"ALE = {ALE:,.0f} EGP/year")
'`,
        expectedOutput: `SLE = 60,000 EGP
ALE = 30,000 EGP/year`,
        explanation:
          'كده الخسارة السنوية المتوقعة بدون حماية هي 30,000 جنيه. أي ضابط أمان تكلفته السنوية أقل من 30,000 جنيه (مثلاً Backup بـ 8,000 جنيه) هو استثمار مربح!',
      },
      {
        title: 'قارن استراتيجيات معالجة المخاطر الأربعة',
        instruction:
          'اختار الإجراء المناسب حسب نتيجة الحساب:',
        command: `Mitigate (تقليل):  شراء Backup وMFA بـ 8,000/سنة (أقل من ALE!)
Transfer (نقل):    تأمين سيبراني Cyber Insurance ضد الكوارث
Avoid (تجنب):      إلغاء خدمة غير مربحة وعالية الخطر تمامًا
Accept (قبول):     توثيق رسمي من الإدارة لو تكلفة الحماية أعلى من الخسارة`,
        expectedOutput: `قرار مبني على أرقام ومخاطر فعلية مش مجرد شراء أدوات غالية.`,
        explanation:
          'قاعدة ذهبية في CISSP و Security+: لا تنفق 100,000 جنيه لحماية أصل خسارته السنوية المتوقعة 5,000 جنيه.',
      },
      {
        title: 'حدد RTO و RPO من تحليل BIA',
        instruction:
          'لكل خدمة حرجة اكتب الرقمين دول بوضوح:',
        command: `RTO (Recovery Time Objective):  أقصى وقت توقف مسموح (مثلاً ساعتين)
RPO (Recovery Point Objective): أقصى بيانات ممكن نخسرها زمنيًا (مثلاً 15 دقيقة = Backup كل 15 دقيقة)`,
        expectedOutput: `ترجمة متطلبات العمل مباشرة لجدول النسخ الاحتياطي وخطة DR.`,
        explanation:
          'كل ما RTO و RPO يقلوا، تكلفة البنية التحتية والتكرار بتزيد — التوازن قرار إداري وتقني مشترك.',
      },
    ],
    commonMistake:
      'الخلط بين Risk (احتمالية + أثر) و Vulnerability (نقطة ضعف)، أو محاولة القضاء على الخطر 100% (مفيش شيء اسمه Zero Risk).',
  },
  'm14-l2': {
    goal: 'هتتعلم تطبق إطار NIST CSF 2.0 عمليًا وتربط 6 ضوابط حقيقية درستها في المنهج بوظائفه الستة (Govern إلى Recover).',
    whereToPractice: 'جدول مراجعة عملي (Spreadsheet أو ملف Markdown).',
    steps: [
      {
        title: 'اربط كل إجراء أمني بوظيفة NIST CSF 2.0 المناسبة',
        instruction:
          'راجع المصفوفة دي وتدرّب على التمييز بين الوظائف الستة الجديدة في إصدار 2.0:',
        command: `GV (Govern):   اعتماد سياسة الأمن وتحديد مسؤوليات الإدارة والميزانية
ID (Identify): جرد الأصول وتصنيف البيانات وتقييم المخاطر
PR (Protect):  تطبيق MFA و Least Privilege و Firewall و التشفير
DE (Detect):   مراقبة السجلات في SIEM وتشغيل IDS/EDR
RS (Respond):  احتواء الحادثة وتصعيدها وكتابة تقرير الحادثة
RC (Recover):  استعادة الأنظمة من Offline Backup وتحديث الضوابط`,
        expectedOutput: `خريطة شاملة تثبت تغطية دورة الحياة الأمنية كاملة.`,
        explanation:
          'التحديث الأهم في NIST CSF 2.0 هو إضافة وظيفة Govern (GV) كمظلة تربط كل الوظائف التقنية بقرارات الإدارة.',
      },
      {
        title: 'قيّم النضج الحالي وحدد الفجوات (Gap Analysis)',
        instruction:
          'اختار مشروع أو شبكة مدرستك/شركتك وحط تقييم من 0 إلى 3 لكل وظيفة:',
        command: `Example:
PR (Protect): 2/3 (موجود Firewall لكن مفيش MFA على كل الحسابات)
DE (Detect):  1/3 (مفيش تجميع مركزي للسجلات SIEM)
-> الفجوة الأهم: تفعيل MFA ثم بدء جمع سجلات Auth مركزياً.`,
        expectedOutput: `خطة تحسين واضحة بالأولويات بدل عشوائية التنفيذ.`,
        explanation:
          'ده بالظبط اللي بيشتغل عليه مستشارو GRC ومدققو ISO 27001 في الواقع.',
      },
      {
        title: 'اعرف نطاق أشهر معايير الامتثال',
        instruction:
          'لو موقع بيخزن بيانات بطاقات دفع → PCI-DSS. لو بيعالج بيانات مواطنين أوروبيين → GDPR. لو عايز نظام إدارة أمن معلومات شامل → ISO 27001.',
        command: `Credit Cards -> PCI-DSS | EU Personal Data -> GDPR | ISMS -> ISO 27001`,
        expectedOutput: `ربط صحيح بين نوع البيانات والمتطلب القانوني.`,
        explanation:
          'الالتزام القانوني (Compliance) هو الحد الأدنى الإجباري، وليس سقف الأمان الفعلي.',
      },
    ],
    commonMistake:
      'الظن إن الحصول على شهادة امتثال (Compliance) مرة في السنة معناه الشركة محمية طول السنة ضد المهاجمين.',
  },
  'm14-l3': {
    goal: 'هتتعلم تختار مسارك المهني الأول في الأمن السيبراني وتبني أول مشروع حقيقي على GitHub يثبت مهارتك العملية قدام أصحاب الشغل.',
    whereToPractice: 'حسابك على GitHub + خطة الـ 90 يوم.',
    steps: [
      {
        title: 'حدد مسارك الأساسي للأشهر التلاتة الجاية',
        instruction:
          'اختر مسار واحد تركز فيه الأول بدل التشتت في كل المجالات مع بعض:',
        command: `Blue Team (SOC Analyst):   Linux + Networking + SIEM + Event Logs -> Security+ / CySA+
Web AppSec (Pentesting):   HTTP + OWASP 2025 + Burp Suite + PortSwigger -> eJPT / BSCP
GRC / Risk Analyst:        NIST CSF 2.0 + ISO 27001 + Policies -> Security+ / CISA
Cloud / DevSecOps:         IAM + Docker + CI/CD + Terraform -> AWS Security`,
        expectedOutput: `خطة مركزة بتبني مهارة عميقة وقابلة للقياس.`,
        explanation:
          'أصحاب الشغل بيختاروا المبتدئ اللي عنده أساس قوي ومشاريع حقيقية في مسار واضح أكتر من اللي سمع فيديوهات سطحية في 10 تخصصات.',
      },
      {
        title: 'انشر أول مشروع عملي ليك على GitHub',
        instruction:
          'خد سكربت analyze_logs.py أو fim_demo.py اللي بنيته في الوحدة 11 واكتبلو ملف README.md نظيف يوضح:',
        command: `# Linux SSH Brute-Force Log Analyzer
1. Problem: اكتشاف محاولات الدخول الفاشلة المتكررة تلقائيًا.
2. How to run: python3 analyze_logs.py
3. Sample output: (لقطة ناتج تجريبي بدون أي بيانات سرية!)
4. MITRE Mapping: T1110 (Brute Force)`,
        expectedOutput: `مستودع GitHub مرتب تقدر تحطه في سيرتك الذاتية (CV) فورًا.`,
        explanation:
          'توثيق المشكلة والطريقة والناتج وربطه بـ MITRE ATT&CK بيخلي مشروعك يبان شغل مهندس محترف.',
      },
      {
        title: 'نفّذ جدول خطة الـ 90 يوم الأسبوعي',
        instruction:
          'التزم بـ 60–90 دقيقة يوميًا (70% تطبيق عملي و30% قراءة):',
        command: `Days 1-30:   Linux + Networking + Wireshark + CIA/IAM
Days 31-60:  SQL Logs + OWASP Top 10:2025 + Python Automation
Days 61-90:  SOC Triage + PortSwigger/TryHackMe Rooms + 2 GitHub Projects`,
        expectedOutput: `انتقال حقيقي من متفرج إلى جاهز لتدريب عملي أو وظيفة Junior.`,
        explanation:
          'الاستمرارية في التطبيق العملي اليومي هي الفارق الحقيقي الوحيد في مجال الأمن السيبراني.',
      },
    ],
    commonMistake:
      'شراء كورسات كتيرة أو جمع شهادات حضور بدون بناء أي مشروع عملي حقيقي أو حل تحديات موثقة في PortSwigger / TryHackMe.',
  },
};
