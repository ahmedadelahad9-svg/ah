import type { ModuleDeepGuide, QuizQuestion } from '../types/academy';

export const BONUS_QUIZZES: Record<number, QuizQuestion[]> = {
  1: [
    {
      id: 'm1-b1',
      question: 'أي مبدأ أمني يضمن عدم قدرة الموظف على إنكار إرساله لطلب تعديل قاعدة بيانات موقّع رقميًا؟',
      options: ['Availability', 'Non-repudiation', 'Obfuscation', 'Compression'],
      correctIndex: 1,
      explanation: 'عدم الإنكار Non-repudiation يعتمد على التوقيع الرقمي وسجلات التدقيق الموثقة لإثبات هوية المنفّذ.',
    },
    {
      id: 'm1-b2',
      question: 'النسخ الاحتياطي الذي يعيد النظام للعمل بعد حذف ملفات عن طريق الخطأ يُصنف كضابط:',
      options: ['Deterrent', 'Corrective', 'Directive', 'Detective'],
      correctIndex: 1,
      explanation: 'الضابط التصحيحي Corrective يُستخدم بعد الحادثة لإرجاع النظام إلى حالته السليمة.',
    },
    {
      id: 'm1-b3',
      question: 'ما هي أهمية وجود Rollback Plan داخل إجراءات Change Management؟',
      options: [
        'زيادة سرعة الإنترنت تلقائيًا',
        'توثيق خطوات الرجوع الفوري للحالة السليمة السابقة إذا تسبب التغيير في عطل أو ثغرة',
        'إلغاء الحاجة لأخذ موافقة الإدارة',
        'استبدال كلمات المرور بـ Base64',
      ],
      correctIndex: 1,
      explanation: 'خطة الرجوع تحمي ركيزة Availability عند فشل أي تعديل على أنظمة الإنتاج.',
    },
  ],
  2: [
    {
      id: 'm2-b1',
      question: 'تطبيق درجة CVSS = 9.8 وحده لا يكفي لتحديد الأولوية في الشركة؛ ما العامل الإضافي الأهم؟',
      options: [
        'لون واجهة البرنامج',
        'هل النظام المصاب مكشوف للإنترنت وهل يوجد استغلال فعلي نشط للثغرة',
        'حجم شاشة الموظف',
        'عدد الخطوط المثبتة على السيرفر',
      ],
      correctIndex: 1,
      explanation: 'الأولوية الواقعية تجمع بين شدة CVSS وبين التعرض (Exposure) والأثر التجاري ووجود استغلال نشط.',
    },
    {
      id: 'm2-b2',
      question: 'ما الفرق بين Rootkit وRansomware؟',
      options: [
        'Rootkit تخفي وجود البرمجية والعمليات على مستوى النظام، أما Ransomware فتشفر الملفات لطلب فدية',
        'كلاهما يرسلان إعلانات للمتصفح فقط',
        'Ransomware يعمل في الشبكات المحلية فقط',
        'Rootkit أداة رسمية لتحديث Windows',
      ],
      correctIndex: 0,
      explanation: 'الهدف الأساسي لـ Rootkit هو التخفي والاستمرارية العميقة، بينما Ransomware تهدف للابتزاز بالتشفير.',
    },
    {
      id: 'm2-b3',
      question: 'في MITRE ATT&CK، ما الذي يصفه التكتيك (Tactic) مقابل التقنية (Technique)؟',
      options: [
        'التكتيك يصف الهدف المرحلي للمهاجم، والتقنية تصف الأسلوب الذي ينفذ به هذا الهدف',
        'التكتيك خاص بـ Linux فقط',
        'التقنية عنوان IP ثابت فقط',
        'لا فرق بينهما',
      ],
      correctIndex: 0,
      explanation: 'مثال: Initial Access هو تكتيك (لماذا)، بينما T1566 Phishing هي تقنية (كيف).',
    },
  ],
  3: [
    {
      id: 'm3-b1',
      question: 'ما هو الخطر المباشر لهجوم MFA Fatigue / Push Bombing؟',
      options: [
        'تلف شاشة الهاتف',
        'إغراق الضحية بطلبات موافقة متتالية حتى يضغط Approve بالخطأ أو بدافع الإرهاق',
        'حذف سجل DNS في الراوتر',
        'تعطيل تشفير TLS 1.3',
      ],
      correctIndex: 1,
      explanation: 'ميزة Number Matching ومفاتيح FIDO2 توقف هذا الأسلوب تمامًا.',
    },
    {
      id: 'm3-b2',
      question: 'أي نموذج صلاحيات يربط الصلاحية تلقائيًا بالدور الوظيفي (مثل محاسب أو محلل SOC)؟',
      options: ['RBAC', 'MAC', 'DAC فقط', 'WPA3'],
      correctIndex: 0,
      explanation: 'Role-Based Access Control (RBAC) يبسط إدارة الصلاحيات ويمنع التوزيع العشوائي الفردي.',
    },
    {
      id: 'm3-b3',
      question: 'ما وظيفة سجل DKIM في حماية البريد الإلكتروني؟',
      options: [
        'إخفاء عنوان المرسل',
        'إضافة توقيع رقمي للرسالة لإثبات أنها لم تُعدل وأنها صادرة من نطاق موثق',
        'فحص الملفات المرفقة بمضاد فيروسات',
        'زيادة سرعة تسليم الإيميل',
      ],
      correctIndex: 1,
      explanation: 'DKIM يتحقق من سلامة ومصدر الرسالة عبر مفاتيح عامة منشورة في DNS.',
    },
  ],
  4: [
    {
      id: 'm4-b1',
      question: 'كم عدد عناوين IP القابلة للتخصيص للأجهزة داخل شبكة /24 (IPv4)؟',
      options: ['256', '254', '128', '64'],
      correctIndex: 1,
      explanation: 'الشبكة /24 تحوي 256 عنوانًا إجماليًا، يُخصم منها عنوان الشبكة وعنوان البث (Broadcast) ليبقى 254.',
    },
    {
      id: 'm4-b2',
      question: 'لماذا يُعد استخدام Telnet (Port 23) غير مقبول في شبكات الشركات الحديثة؟',
      options: [
        'لأنه لا يعمل على Windows',
        'لأنه ينقل بيانات الدخول والأوامر بنص واضح (Plaintext) بدون تشفير',
        'لأنه يدعم IPv6 فقط',
        'لأنه بطيء في عرض الصور',
      ],
      correctIndex: 1,
      explanation: 'يجب دائمًا استبدال Telnet ببروتوكول SSH (Port 22) المشفر.',
    },
    {
      id: 'm4-b3',
      question: 'إذا شاهدت في Wireshark استعلامات DNS شديدة الطول وعشوائية تتكرر لنفس النطاق الفرعي، فهذا مؤشر على:',
      options: ['سرعة الإنترنت', 'DNS Tunneling محتمل لتسريب البيانات أو اتصال C2', 'تحديث تلقائي للخطوط', 'صلاحيات sudo'],
      correctIndex: 1,
      explanation: 'المهاجمون يخبئون البيانات المشفرة أو المرمزة داخل أسماء النطاقات الفرعية للالتفاف على Firewall.',
    },
  ],
  5: [
    {
      id: 'm5-b1',
      question: 'أي تقنية تسمح بفحص حزم HTTPS/HTTP لمنع هجمات SQL Injection وXSS قبل وصولها لخادم الويب؟',
      options: ['WAF (Web Application Firewall)', 'DHCP', 'ARP', 'NTP'],
      correctIndex: 0,
      explanation: 'WAF يفحص طبقة التطبيق Layer 7 المتعلقة ببروتوكول HTTP ويوفر طبقة حماية إضافية.',
    },
    {
      id: 'm5-b2',
      question: 'ما هي الفائدة الأساسية لوضع أجهزة الضيوف وIoT في VLAN منفصلة؟',
      options: [
        'تسريع تحميل الفيديوهات',
        'تقييد الحركة الجانبية (Lateral Movement) ومنع وصولها لخوادم الشركة الداخلية',
        'إلغاء الحاجة لكلمة مرور الواي فاي',
        'منع استخدام بروتوكول DNS',
      ],
      correctIndex: 1,
      explanation: 'عزل الأجهزة الأقل ثقة يقلل نطاق الضرر إذا تم اختراق أي جهاز منها.',
    },
    {
      id: 'm5-b3',
      question: 'ما الفرق بين Anomaly-based Detection وSignature-based Detection؟',
      options: [
        'Anomaly تبحث عن انحرافات عن النمط الطبيعي (وقد تكشف Zero-Day)، وSignature تطابق أنماطًا معروفة مسبقًا',
        'Signature أبطأ وتكشف هجمات جديدة فقط',
        'لا يوجد أي فرق بينهما',
        'Anomaly تعمل على كابلات Ethernet فقط',
      ],
      correctIndex: 0,
      explanation: 'تجمع الأنظمة الحديثة بين الطريقتين لتحقيق دقة عالية في رصد المعروف والجديد.',
    },
  ],
  6: [
    {
      id: 'm6-b1',
      question: 'ماذا يعني وجود صلاحية -rwsr-xr-x على ملف تنفيذي مملوك لـ root في Linux؟',
      options: [
        'ملف عادي للقراءة فقط',
        'ملف يحمل صلاحية SUID ويعمل بصلاحيات root عند تشغيله من أي مستخدم',
        'ملف مخفي داخل مجلد /tmp',
        'ملف غير قابل للتنفيذ',
      ],
      correctIndex: 1,
      explanation: 'الحرف s في خانة تنفيذ المالك يشير إلى SUID، ويجب تدقيق هذه الملفات بانتظام لمنع Privilege Escalation.',
    },
    {
      id: 'm6-b2',
      question: 'لماذا نضع أمر sort قبل uniq -c عند عد تكرارات عناوين IP في auth.log؟',
      options: [
        'لأن uniq يحذف السطور الفارغة فقط',
        'لأن uniq يدمج ويعد السطور المتطابقة المتجاورة فقط',
        'لأن sort يشفر عناوين IP',
        'لا يوجد سبب تقني لذلك',
      ],
      correctIndex: 1,
      explanation: 'إذا لم تُفرز السطور أولًا فستُحسب التكرارات المتباعدة كقيم منفصلة.',
    },
    {
      id: 'm6-b3',
      question: 'أي مجلد يُستخدم بكثرة من المهاجمين لوضع أدواتهم المؤقتة لأنه يقبل الكتابة من الجميع غالبًا؟',
      options: ['/etc', '/tmp', '/boot', '/usr/bin'],
      correctIndex: 1,
      explanation: 'مجلد /tmp عالمي الكتابة، لذا يجب مراقبته وتقييد تنفيذه بخيار noexec حيثما أمكن.',
    },
  ],
  7: [
    {
      id: 'm7-b1',
      question: 'أي Event ID في Windows يُوثّق محاولة تسجيل دخول فاشلة؟',
      options: ['4624', '4625', '4720', '1102'],
      correctIndex: 1,
      explanation: '4625 محاولة فاشلة، بينما 4624 تسجيل دخول ناجح.',
    },
    {
      id: 'm7-b2',
      question: 'أي عبارة SQL تُستخدم لعرض أول 10 صفوف أو ترتيب النتائج من الأحدث للأقدم؟',
      options: ['ORDER BY event_time DESC', 'DELETE FROM logs', 'DROP TABLE auth', 'ALTER USER'],
      correctIndex: 0,
      explanation: 'ORDER BY ... DESC يرتب الأحداث تنازليًا لإظهار أحدث الوقائع أولًا.',
    },
    {
      id: 'm7-b3',
      question: 'ما الفائدة العملية من تثبيت Sysmon على أجهزة Windows في بيئة SOC؟',
      options: [
        'تقليل استهلاك البطارية',
        'توفير سجلات تفصيلية دقيقة للعمليات والاتصالات الشبكية والملفات وتعديلات Registry',
        'استبدال جدار الحماية الخارجي بالكامل',
        'إغلاق منفذ 443 تلقائيًا',
      ],
      correctIndex: 1,
      explanation: 'Sysmon تسد فجوة الرؤية في سجلات Windows الافتراضية وتساعد في رصد الهجمات المتقدمة.',
    },
  ],
  8: [
    {
      id: 'm8-b1',
      question: 'ما هو الدور الأساسي لقيمة الـ Salt عند تجزئة كلمات المرور؟',
      options: [
        'جعل كلمة المرور قابلة للعكس عند نسيانها',
        'ضمان اختلاف البصمة لنفس كلمة المرور بين مستخدمين مختلفين وإفشال جداول Rainbow Tables',
        'تقليل طول البصمة لـ 4 حروف',
        'تشفير حركة DNS',
      ],
      correctIndex: 1,
      explanation: 'الـ Salt قيمة عشوائية فريدة لكل حساب تجعل الهجمات المعدة مسبقًا غير فعالة.',
    },
    {
      id: 'm8-b2',
      question: 'ما المقصود بخاصية Perfect Forward Secrecy (PFS) في بروتوكول TLS 1.3؟',
      options: [
        'منع استخدام الشهادات الرقمية',
        'استخدام مفاتيح جلسة مؤقتة بحيث لا يمكن فك تسجيلات قديمة حتى لو تسرب المفتاح الخاص للسيرفر لاحقًا',
        'السماح باتصال HTTP غير مشفر',
        'إلغاء الحاجة للمتصفح',
      ],
      correctIndex: 1,
      explanation: 'PFS تحمي سرية الجلسات السابقة وتحد من أثر أي تسريب مستقبلي للمفتاح الخاص.',
    },
    {
      id: 'm8-b3',
      question: 'أي من الخوارزميات التالية أصبحت ضعيفة ويجب التوقف عن استخدامها تمامًا؟',
      options: ['AES-256-GCM', 'SHA-256', 'MD5 وSHA-1', 'Argon2id'],
      correctIndex: 2,
      explanation: 'MD5 وSHA-1 تعاني من ثغرات تصادم (Collisions) وضعف في مقاومة الهجمات الحديثة.',
    },
  ],
  9: [
    {
      id: 'm9-b1',
      question: 'ما الذي تعنيه الخاصية HttpOnly على ملف Session Cookie؟',
      options: [
        'إرسال الكوكي عبر HTTP فقط ومنع HTTPS',
        'منع أكواد JavaScript من قراءة قيمة الكوكي عبر document.cookie',
        'حذف الكوكي بعد ثانية واحدة',
        'مشاركة الكوكي مع جميع المواقع الخارجية',
      ],
      correctIndex: 1,
      explanation: 'HttpOnly يحد من سرقة رمز الجلسة عند وقوع ثغرة XSS.',
    },
    {
      id: 'm9-b2',
      question: 'أي ثغرة تندرج ضمن A01:2025 Broken Access Control وتحدث عندما يقبل السيرفر رابط URL من المستخدم ويتصل بخدمات داخلية؟',
      options: ['SSRF (Server-Side Request Forgery)', 'Clickjacking', 'Password Spraying', 'ARP Spoofing'],
      correctIndex: 0,
      explanation: 'SSRF أُدرجت ضمن A01 في قائمة OWASP Top 10:2025.',
    },
    {
      id: 'm9-b3',
      question: 'ما الفرق الأساسي بين فحص SAST وفحص DAST؟',
      options: [
        'SAST يفحص الكود المصدري دون تشغيله، وDAST يفحص التطبيق أثناء تشغيله من الخارج',
        'SAST يعمل على السحابة فقط',
        'DAST يستبدل الحاجة لإصلاح الكود',
        'كلاهما مخصص لقواعد بيانات SQL فقط',
      ],
      correctIndex: 0,
      explanation: 'تكامل SAST (مبكرًا) مع DAST (بعد النشر في بيئة الاختبار) يكشف نطاقًا أوسع من الثغرات.',
    },
  ],
  10: [
    {
      id: 'm10-b1',
      question: 'أي إعداد سحابي يُعد من أشهر أسباب تسريب بيانات الشركات في AWS وAzure؟',
      options: ['تفعيل MFA', 'ترك Storage Buckets بصلاحية قراءة عامة Public Read', 'استخدام TLS 1.3', 'تشغيل CloudTrail'],
      correctIndex: 1,
      explanation: 'التخزين السحابي المفتوح للعامة دون قصد هو أحد أكثر الأخطاء كارثية وانتشارًا.',
    },
    {
      id: 'm10-b2',
      question: 'لماذا يُنصح باستخدام صور أساس خفيفة مثل Alpine أو Distroless عند بناء حاويات Docker؟',
      options: [
        'لتقليل عدد الحزم المثبتة وتصغير سطح الهجوم والثغرات المعروفة',
        'لأن Docker لا يدعم Ubuntu',
        'لإخفاء ملف Dockerfile عن المطورين',
        'لفتح جميع المنافذ تلقائيًا',
      ],
      correctIndex: 0,
      explanation: 'تقليل الأدوات غير الضرورية داخل الصورة يصعّب استغلالها ويسرّع الفحص والنشر.',
    },
    {
      id: 'm10-b3',
      question: 'ما معنى مفهوم Shift-Left Security في DevSecOps؟',
      options: [
        'نقل السيرفرات لمجلد مختلف',
        'إدخال الفحص الأمني والأتمتة مبكرًا في دورة التطوير وخط CI/CD بدل تأجيله لنهاية المشروع',
        'تقليل عدد المراجعين الأمنيين',
        'إلغاء اختبارات الجودة',
      ],
      correctIndex: 1,
      explanation: 'اكتشاف الثغرة وقت كتابة الكود أقل تكلفة وأكثر أمانًا بكثير من اكتشافها بعد النشر.',
    },
  ],
  11: [
    {
      id: 'm11-b1',
      question: 'لماذا نستخدم is_relative_to(BASE_DIR) بعد resolve() في Python؟',
      options: [
        'لتسريع قراءة الملفات',
        'لمنع ثغرة Path Traversal عبر التأكد أن المسار النهائي لا يخرج عن المجلد المسموح',
        'لتشفير محتوى الملف بـ AES',
        'لتعديل صلاحيات الملف إلى 777',
      ],
      correctIndex: 1,
      explanation: 'الدالة resolution تفك الرموز مثل ../ والروابط الرمزية، ثم يتحقق is_relative_to من البقاء داخل المجلد الآمن.',
    },
    {
      id: 'm11-b2',
      question: 'لماذا يُعد دمج re مع وحدة ipaddress.ip_address() أفضل من الاعتماد على Regex وحده؟',
      options: [
        'لأن ipaddress يتأكد من أن القيمة عنوان IP صالح منطقيًا وليست مثل 999.999.1.1',
        'لأن re لا تعمل على Python 3',
        'لأن ipaddress تشفر الاتصال',
        'لا توجد أي فائدة إضافية',
      ],
      correctIndex: 0,
      explanation: 'التحقق البنيوي يمنع التقاط أرقام غير صالحة ويسمح باستبعاد العناوين الداخلية بسهولة.',
    },
    {
      id: 'm11-b3',
      question: 'ما هو التوقيت القياسي الأفضل لكتابته في تقارير JSON الناتجة عن أدوات Python الدفاعية؟',
      options: ['توقيت الجهاز المحلي بدون منطقة زمنية', 'توقيت UTC بصيغة ISO 8601', 'اسم اليوم فقط', 'لا حاجة لتسجيل الوقت'],
      correctIndex: 1,
      explanation: 'توحيد التوقيت بـ UTC بصيغة ISO 8601 يمنع أي تضارب عند دمج التقارير مع أنظمة SIEM.',
    },
  ],
  12: [
    {
      id: 'm12-b1',
      question: 'ما هي المهمة الرئيسية لمحلل SOC Tier 1؟',
      options: [
        'شراء الخوادم الجديدة للشركة',
        'مراقبة التنبيهات وإجراء Triage أولي لاستبعاد False Positives وتصعيد الحوادث الحقيقية',
        'كتابة السياسة القانونية للمؤسسة',
        'إصلاح كابلات الشبكة المادية',
      ],
      correctIndex: 1,
      explanation: 'Tier 1 هو خط الدفاع الأول لفرز التنبيهات والتحقق منها وتصعيدها لـ Tier 2 عند اللزوم.',
    },
    {
      id: 'm12-b2',
      question: 'ماذا يعني المقياس MTTR في عمليات الأمان؟',
      options: [
        'متوسط حجم ملف السجل',
        'متوسط الوقت اللازم للاستجابة للحادثة وإصلاحها واستعادة الوضع الطبيعي',
        'عدد كلمات المرور في قاعدة البيانات',
        'سرعة كارت الشبكة',
      ],
      correctIndex: 1,
      explanation: 'كلما انخفض MTTD (زمن الكشف) وMTTR (زمن الاستجابة)، قل الضرر المحتمل على المؤسسة.',
    },
    {
      id: 'm12-b3',
      question: 'ما دور تقنية UEBA داخل مركز العمليات الأمنية؟',
      options: [
        'إدارة شهادات SSL',
        'اكتشاف السلوكيات الشاذة عن النمط الطبيعي للمستخدمين والأجهزة مثل التهديد الداخلي',
        'بديل لجدار الحماية المنزلي فقط',
        'فحص أخطاء النحو في الأكواد',
      ],
      correctIndex: 1,
      explanation: 'UEBA تبني Baseline لسلوك المستخدم وتنبه للانحرافات غير المعتادة كالتحميل الضخم في ساعات غير معتادة.',
    },
  ],
  13: [
    {
      id: 'm13-b1',
      question: 'ما الغرض من استخدام Write Blocker عند أخذ صورة جنائية لقرص صلب؟',
      options: [
        'تسريع نقل الملفات عبر Wi-Fi',
        'منع أي كتابة أو تعديل غير مقصود على وسيط الدليل الأصلي أثناء النسخ',
        'حذف الملفات المؤقتة تلقائيًا',
        'ضغط الملفات لتوفير المساحة',
      ],
      correctIndex: 1,
      explanation: 'أي بايت يُكتب على القرص الأصلي يغير بصمة SHA-256 ويُفسد سلامة الدليل.',
    },
    {
      id: 'm13-b2',
      question: 'في مرحلة الاحتواء (Containment) لحادثة Ransomware نشطة، ما هو التصرف الأصح؟',
      options: [
        'عمل Format للجهاز فورًا',
        'عزل الجهاز عن الشبكة فورًا لوقف الانتشار مع الحفاظ على الأدلة لتحليل DFIR',
        'دفع الفدية قبل التحقيق',
        'تجاهل التنبيه حتى اليوم التالي',
      ],
      correctIndex: 1,
      explanation: 'العزل الشبكي السريع يوقف انتشار البرمجية دون مسح الأدلة الضرورية للتحقيق.',
    },
    {
      id: 'm13-b3',
      question: 'ما الذي يميز القسم التنفيذي (Executive Summary) في تقرير الحادثة؟',
      options: [
        'يحتوي على أكواد Python كاملة فقط',
        'ملخص واضح ومختصر للإدارة يبين ماذا حدث وما الأثر وما القرارات المطلوبة دون إغراق تقني',
        'يسرد جميع حزم Wireshark واحدة بواحدة',
        'يتجنب ذكر أي توصيات',
      ],
      correctIndex: 1,
      explanation: 'متخذو القرار يحتاجون صورة دقيقة وسريعة للأثر والخطوات القادمة.',
    },
  ],
  14: [
    {
      id: 'm14-b1',
      question: 'إذا كان أصل قيمته 200,000$، ونسبة الخسارة المحتملة EF = 25%، ومعدل الحدوث السنوي ARO = 0.5، فما قيمة ALE؟',
      options: ['50,000$', '25,000$', '100,000$', '10,000$'],
      correctIndex: 1,
      explanation: 'SLE = 200,000 × 0.25 = 50,000$، ثم ALE = SLE × ARO = 50,000 × 0.5 = 25,000$.',
    },
    {
      id: 'm14-b2',
      question: 'ماذا يعني المؤشر RPO (Recovery Point Objective)؟',
      options: [
        'أقصى كمية بيانات (فترة زمنية) مقبول فقدانها عند وقوع كارثة',
        'عدد الأجهزة في شبكة Wi-Fi',
        'نسبة نجاح اختبار الوحدة',
        'أطول كلمة مرور مسموحة',
      ],
      correctIndex: 0,
      explanation: 'مثال: إذا كان RPO = ساعة واحدة، فلازم يتم النسخ الاحتياطي كل ساعة على الأقل.',
    },
    {
      id: 'm14-b3',
      question: 'ما أفضل ترتيب واقعي لشهادات الأمن السيبراني للمبتدئ الذي يريد دخول وظيفة SOC؟',
      options: [
        'البدء بـ CISSP مباشرة دون خبرة',
        'أساس عملي (Linux/Networking) + Google Cybersecurity أو CompTIA Security+ ثم CySA+/BTL1',
        'تخطي الأساسيات وحفظ أدوات جاهزة فقط',
        'الاكتفاء بقراءة العناوين دون تطبيق',
      ],
      correctIndex: 1,
      explanation: 'Security+ (SY0-701) مع مشاريع عملية موثقة على GitHub هما أقوى نقطة انطلاق واقعية.',
    },
  ],
};

export const MODULE_DEEP_GUIDES: Record<number, ModuleDeepGuide> = {
  1: {
    cyberAngle:
      'تمثل هذه الوحدة النطاق الأول في CompTIA Security+ SY0-701 (وزنه 12%)؛ أي مهندس أمني يجب أن يقيّم كل قرار تقني وفق CIA Triad وأنواع الضوابط وZero Trust قبل شراء أي أداة.',
    careerRoles: [
      'Junior Security Analyst',
      'GRC Analyst (Governance, Risk & Compliance)',
      'IT Security Administrator',
    ],
    attackScenarios: [
      {
        title: 'ضرب Availability بهجوم DDoS منظم',
        howItHappens: 'مئات آلاف الطلبات الوهمية من Botnet تغرق خادم الويب فيتعطل على العملاء الحقيقيين.',
        rootCause: 'غياب Rate Limiting وخدمات حماية DDoS وخطط التوافر العالي.',
        howToStopIt: 'CDN/DDoS Scrubbing + Rate Limiting + Load Balancing + خطة استعادة مجربة.',
      },
      {
        title: 'كسر Integrity بتعديل بيانات بدون تدقيق',
        howItHappens: 'مستخدم بصلاحية واسعة يعدل سجل فواتير أو إعدادات بدون وجود Audit Log غير قابل للتعديل.',
        rootCause: 'خرق مبدأ Least Privilege وغياب Non-repudiation.',
        howToStopIt: 'فصل المهام + سجلات تدقيق مركزية + توقيع رقمي للعمليات الحساسة.',
      },
    ],
    checklist: [
      'حدّد الأصول الحرجة وقيمها وفق CIA Triad.',
      'صنّف الضوابط الحالية: Preventive / Detective / Corrective.',
      'تأكد من تطبيق AAA (خصوصًا Accounting عبر Logs).',
      'تحقق من إزالة الثقة الضمنية باتجاه Zero Trust.',
      'فعّل نموذج Change Management رسمي قبل أي تعديل إنتاجي.',
    ],
    commonMistakes: [
      {
        mistake: 'الاعتقاد إن الأمان يعني السرية فقط وإهمال التوافر والسلامة.',
        fix: 'تشفير البيانات بدون Backup يترك المؤسسة عرضة للشلل عند هجوم Ransomware.',
      },
      {
        mistake: 'الاعتماد على أداة Preventive واحدة مثل Firewall فقط.',
        fix: 'طبق Defense in Depth بدمج ضوابط وقائية وكاشفة وتصحيحية.',
      },
      {
        mistake: 'تنفيذ تغييرات مباشرة على خادم الإنتاج بدون Rollback Plan.',
        fix: 'اختبر في بيئة Staging واحفظ نسخة الإعدادات السابقة دائمًا.',
      },
    ],
    practicalChecks: [
      {
        command: 'CIA Check: [C] Encryption/ACL | [I] SHA-256/Signatures | [A] Backups/Redundancy',
        description: 'قاعدة مراجعة سريعة لأي خدمة جديدة قبل إطلاقها.',
        whereToRun: 'قائمة مراجعة التصميم (Architecture Review)',
      },
    ],
  },
  2: {
    cyberAngle:
      'تمثل النطاق الثاني في Security+ SY0-701 (22%): فهم دوافع Threat Actors وأنواع Malware وأطر MITRE ATT&CK وCyber Kill Chain هو ما يحوّل المحلل من قارئ تنبيهات إلى صياد تهديدات.',
    careerRoles: [
      'Threat Intelligence Analyst',
      'SOC Analyst (Tier 1 / Tier 2)',
      'Vulnerability Management Analyst',
    ],
    attackScenarios: [
      {
        title: 'استغلال ثغرة غير محدثة للانتشار كـ Worm',
        howItHappens: 'جهاز غير محدث يستقبل حمولة خبيثة وتنسخ نفسها تلقائيًا للأجهزة المجاورة عبر SMB 445.',
        rootCause: 'تأخر Patch Management وعدم تقسيم الشبكة الداخلية.',
        howToStopIt: 'إدارة تحديثات دورية بناءً على CVSS + عزل VLAN + قفل SMB بين محطات العمل.',
      },
      {
        title: 'هجوم سلسلة إمداد عبر مكتبة أو تحديث مخترق',
        howItHappens: 'مؤسسة تثبّت تحديثًا موقعًا من مورد تعرض للاختراق فيصل الكود الضار للداخل مباشرة.',
        rootCause: 'غياب مراقبة سلوك التطبيقات وتقييم مخاطر الموردين.',
        howToStopIt: 'Least Privilege للخدمات + مراقبة الاتصالات الصادرة Egress + تقييم موردين + SBOM.',
      },
    ],
    checklist: [
      'احصر سطح الهجوم Attack Surface لكل الخدمات المكشوفة.',
      'رتب إصلاح ثغرات CVE بناءً على CVSS والتعرض الفعلي للإنترنت.',
      'فرّق بدقة بين أنواع Malware (Ransomware/Worm/Trojan/Rootkit).',
      'اربط كل حادثة بمعرفات MITRE ATT&CK المناسبة.',
      'وثّق مؤشرات IoC لكن ركز دفاعك طويل المدى على تعطيل TTPs.',
    ],
    commonMistakes: [
      {
        mistake: 'الاكتفاء بحجب IP واحد فقط بعد اختراق واعتبار الأمر منتهيًا.',
        fix: 'المهاجم يغير IP في دقيقة؛ ابحث عن الـ TTP والسبب الجذري.',
      },
      {
        mistake: 'معاملة كل ثغرات CVSS بنفس السرعة بدون النظر للتعرض.',
        fix: 'الثغرة المكشوفة للإنترنت والمستغلة نشطًا تأتي قبل ثغرة محلية معزولة.',
      },
      {
        mistake: 'الخلط بين Threat (التهديد) وVulnerability (الثغرة).',
        fix: 'الثغرة نقطة ضعف لديك؛ التهديد هو الجهة أو الحدث الذي يستغلها.',
      },
    ],
    practicalChecks: [
      {
        command: 'Kill Chain: Recon → Weaponize → Deliver → Exploit → Install → C2 → Actions',
        description: 'خريطة تتبع مراحل الهجوم لتحديد أين أمكن وقفه أو رصده.',
        whereToRun: 'تقرير تحليل الحوادث',
      },
    ],
  },
  3: {
    cyberAngle:
      'أغلب الاختراقات الواقعية تبدأ بسرقة هوية أو تصيد ناجح؛ إتقان IAM (MFA/SSO/RBAC/ABAC) وبروتوكولات البريد SPF/DKIM/DMARC يغلق أكبر بوابة دخول للمهاجمين.',
    careerRoles: [
      'IAM Engineer (Identity & Access Management)',
      'SOC Analyst (Email & Phishing Triage)',
      'Security Awareness Specialist',
    ],
    attackScenarios: [
      {
        title: 'Credential Stuffing ضد بوابة موظفين بدون MFA',
        howItHappens: 'مهاجم يستخدم قوائم كلمات مرور مسربة من مواقع خارجية للدخول الآلي على حسابات مكررة.',
        rootCause: 'تكرار كلمات المرور وغياب MFA وRate Limiting.',
        howToStopIt: 'فرض MFA/FIDO2 + Password Manager + مراقبة محاولات الدخول الشاذة.',
      },
      {
        title: 'انتحال بريد تنفيذي (BEC) لتغيير حساب تحويل مالي',
        howItHappens: 'رسالة مستعجلة من نطاق مشابه (Typosquatting) تطلب تحويل دفعة لحساب خارجي.',
        rootCause: 'غياب DMARC p=reject وعدم وجود إجراء تأكيد هاتفي موثق.',
        howToStopIt: 'تفعيل SPF/DKIM/DMARC (Reject) + Out-of-band verification للتحويلات المالية.',
      },
    ],
    checklist: [
      'فرض MFA (يفضل Passkeys/FIDO2 أو Authenticator مع Number Matching).',
      'تطبيق RBAC ومبدأ Separation of Duties للحسابات الحساسة.',
      'إجراء Access Reviews دورية لمنع Privilege Creep.',
      'ضبط سجلات DNS لبروتوكولات SPF وDKIM وDMARC.',
      'إلغاء حسابات الموظفين فور انتهاء عملهم (Offboarding).',
    ],
    commonMistakes: [
      {
        mistake: 'الاعتماد على SMS كأعلى مستوى MFA لحسابات الإدارة.',
        fix: 'استخدم FIDO2/Passkeys أو تطبيقات المصادقة لمقاومة SIM Swapping والتصيد.',
      },
      {
        mistake: 'ترك حسابات موظفين سابقين نشطة لشهور.',
        fix: 'ربط نظام الموارد البشرية مع IAM لإيقاف الحسابات فورًا.',
      },
      {
        mistake: 'تقييم البريد الإلكتروني من الاسم المعروض (Display Name) فقط.',
        fix: 'افحص عنوان البريد الفعلي وReply-To ونتيجة SPF/DKIM/DMARC في Headers.',
      },
    ],
    practicalChecks: [
      {
        command: 'dig +short TXT example.com | grep spf\ndig +short TXT _dmarc.example.com',
        description: 'التحقق من وجود سجلات SPF وDMARC لنطاقك المعتمد.',
        whereToRun: 'Ubuntu / WSL Terminal',
      },
    ],
  },
  4: {
    cyberAngle:
      'مستحيل تدافع عن شبكة مش فاهم حركة البيانات فيها؛ تحليل PCAP بـ Wireshark وفهم المنافذ الحرجة وهجمات TCP/IP متطلب أساسي في Security+ وGoogle Cybersecurity وroadmap.sh.',
    careerRoles: [
      'Network Security Engineer',
      'SOC Analyst (PCAP Triage)',
      'Incident Responder',
    ],
    attackScenarios: [
      {
        title: 'استغلال ARP Spoofing للتنصت داخل Wi-Fi محلي',
        howItHappens: 'مهاجم يرسل ردود ARP مزورة ليمرّ الاتصال عبر جهازه قبل الوصول للراوتر.',
        rootCause: 'بروتوكول ARP لا يملك مصادقة وتُترك السويتشات بدون حماية.',
        howToStopIt: 'تفعيل DAI + DHCP Snooping مع فرض HTTPS/TLS على جميع الخدمات.',
      },
      {
        title: 'تسريب بيانات عبر استعلامات DNS غير مراقبة',
        howItHappens: 'برمجية خبيثة ترسل بيانات مشفرة داخل أسماء نطاقات فرعية لخادم المهاجم.',
        rootCause: 'سماح مفتوح بخروج استعلامات DNS لأي خادم دون مراقبة طول الاستعلامات.',
        howToStopIt: 'إجبار استخدام خادم DNS داخلي مراقَب ورصد النطاقات الجديدة والاستعلامات الطويلة.',
      },
    ],
    checklist: [
      'احفظ المنافذ الحرجة: 21, 22, 23, 25, 53, 80, 443, 445, 3389.',
      'تأكد من عدم كشف RDP/SMB/SSH/Telnet للإنترنت العام.',
      'استخدم فلاتر Wireshark الأساسية (dns, http.request, tcp.flags.syn).',
      'راقب أي اتصالات خارجة لمنافذ غير قياسية أو IP مشبوه.',
      'فعّل TLS 1.2/1.3 وDNSSEC حيثما تتاح.',
    ],
    commonMistakes: [
      {
        mistake: 'التقاط حركة شبكة لا تملك تصريحًا بفحصها.',
        fix: 'التزم بـ localhost أو شبكة التدريب الخاصة بك أو إذن كتابي رسمي.',
      },
      {
        mistake: 'النظر لكل الحزم في Wireshark بدون فلاتر.',
        fix: 'ابدأ دائمًا بفلاتر بروتوكول أو عنوان IP أو TCP flags لتقليل الضوضاء.',
      },
      {
        mistake: 'الخلط بين TCP وUDP عند كتابة قواعد Firewall.',
        fix: 'تحقق من البروتوكول المطلوب لكل خدمة (مثل DNS يستخدم UDP 53 بشكل أساسي).',
      },
    ],
    practicalChecks: [
      {
        command: 'nmap 127.0.0.1',
        description: 'فحص المنافذ المفتوحة على جهازك الشخصي فقط للتحقق من عدم وجود خدمات غير لازمة.',
        whereToRun: 'Terminal / PowerShell (جهازك فقط)',
      },
      {
        command: 'ss -tulnp',
        description: 'عرض جميع الخدمات المستمعة للمنافذ على Linux مع معرّف العملية.',
        whereToRun: 'Ubuntu / WSL Terminal',
      },
    ],
  },
  5: {
    cyberAngle:
      'الفرق بين شبكة بتنهار من أول اختراق وشبكة بتحتويه في جهاز واحد هو المعمارية: NGFW بقاعدة Default Deny، عزل DMZ وVLANs، وتكامل IDS/IPS/WAF مع VPN/ZTNA.',
    careerRoles: [
      'Network Defense Architect',
      'Firewall / Security Infrastructure Engineer',
      'Blue Team Engineer',
    ],
    attackScenarios: [
      {
        title: 'قاعدة Firewall مؤقتة مفتوحة للعالم تُنسى شهورًا',
        howItHappens: 'فتح المنفذ 3306 أو 5432 لـ 0.0.0.0/0 أثناء تجربة ثم نسيان إغلاقه.',
        rootCause: 'غياب Change Management والمراجعة الدورية لقواعد ACL.',
        howToStopIt: 'تطبيق Default Deny + مراجعة ربع سنوية + تنبيه تلقائي لأي قاعدة 0.0.0.0/0.',
      },
      {
        title: 'انتقال المهاجم من طابعة أو جهاز ضيف لقاعدة البيانات',
        howItHappens: 'اختراق جهاز IoT في شبكة مسطحة يسمح بفحص والتواصل مع كل خوادم الشركة.',
        rootCause: 'غياب Network Segmentation وVLANs.',
        howToStopIt: 'فصل VLANs (Guest/IoT/Staff/Servers/DMZ) ومنع الاتصال بينها إلا للضرورة.',
      },
    ],
    checklist: [
      'رتّب قواعد Firewall من الأدق للأعم وضع Default Deny في النهاية.',
      'اعزل جميع السيرفرات العامة داخل DMZ.',
      'افصل شبكات الضيوف وIoT عن شبكة الموظفين والسيرفرات.',
      'حدد أين تضع IDS (مراقبة) وأين تضع IPS/WAF (منع فوري).',
      'أمّن الدخول عن بُعد عبر VPN حديث (IPsec/WireGuard) مع MFA أو ZTNA.',
    ],
    commonMistakes: [
      {
        mistake: 'الاعتماد على WAF كبديل عن إصلاح ثغرات الكود.',
        fix: 'WAF طبقة دفاع مؤقتة ومساعدة؛ الكود نفسه لازم يتصلح من الجذر.',
      },
      {
        mistake: 'وضع Allow Any في أعلى جدول القواعد لحل مشكلة اتصال.',
        fix: 'حدد Source IP وDestination IP وPort بدقة لتضيق سطح الهجوم.',
      },
      {
        mistake: 'إهمال Host-based Firewall على أجهزة الموظفين والسيرفرات.',
        fix: 'فعّل ufw/iptables أو Windows Defender Firewall بجانب جدار الشبكة.',
      },
    ],
    practicalChecks: [
      {
        command: 'sudo ufw status verbose',
        description: 'مراجعة حالة وسياسة الجدار الناري المحلي على Ubuntu (Default Deny incoming).',
        whereToRun: 'Ubuntu / WSL Terminal',
      },
    ],
  },
  6: {
    cyberAngle:
      'نظام Linux هو لغة العمل اليومية لأغلب السيرفرات السحابية وأدوات الفحص والـ SOC؛ إتقان الصلاحيات وPipes وتحليل auth.log وتأمين SSH يفتح لك أبواب معظم وظائف المجال.',
    careerRoles: [
      'Linux System / Security Administrator',
      'SOC Analyst (Log Auditing)',
      'Cloud Security Engineer',
    ],
    attackScenarios: [
      {
        title: 'تصعيد صلاحيات محلي عبر Cron أو SUID ضعيف',
        howItHappens: 'مستخدم محدود يعدّل سكربت 777 يشغّله root دوريًا فيكتسب صلاحية root.',
        rootCause: 'سوء إعداد صلاحيات الملفات وعدم تدقيق مهام Cron وملفات SUID.',
        howToStopIt: 'قفل السكربتات بـ 700/750 مملوكة لـ root + تدقيق دوري بـ find.',
      },
      {
        title: 'تخمين كلمات مرور SSH على خادم مكشوف',
        howItHappens: 'بوتات تفحص الإنترنت وترسل آلاف محاولات الدخول يوميًا لـ root عبر المنفذ 22.',
        rootCause: 'ترك PasswordAuthentication yes وPermitRootLogin yes.',
        howToStopIt: 'تفعيل SSH Keys فقط + قفل root + Fail2ban + VPN.',
      },
    ],
    checklist: [
      'استخدم حسابًا عاديًا مع sudo وتجنب العمل المباشر بـ root.',
      'امنع chmod 777 تمامًا وطبّق 600 للمفاتيح والأسرار.',
      'دقق ملفات SUID وCron Jobs الغريبة دوريًا.',
      'تدرّب على grep/awk/sort/uniq -c لتحليل /var/log/auth.log.',
      'أمّن /etc/ssh/sshd_config وأعد تحميل الخدمة بأمان.',
    ],
    commonMistakes: [
      {
        mistake: 'تشغيل chmod 777 لحل خطأ Permission denied.',
        fix: 'حدد المالك الصح بـ chown واستخدم أقل صلاحية مطلوبة (640 أو 750).',
      },
      {
        mistake: 'نسيان أمر sort قبل uniq -c عند عد التكرارات.',
        fix: 'استخدم sort | uniq -c | sort -nr دائمًا لإحصاء دقيق.',
      },
      {
        mistake: 'تغيير إعدادات SSH وإغلاق الجلسة الحالية قبل الاختبار.',
        fix: 'افتح جلسة SSH ثانية للتأكد من نجاح الدخول قبل إغلاق الأولى.',
      },
    ],
    practicalChecks: [
      {
        command: 'find / -perm -4000 -type f 2>/dev/null',
        description: 'جرد جميع ملفات SUID الموجودة على نظام Linux لمراقبة أي إضافة غريبة.',
        whereToRun: 'Ubuntu / WSL Terminal',
      },
      {
        command: 'sudo grep -E "PermitRootLogin|PasswordAuthentication" /etc/ssh/sshd_config',
        description: 'التأكد من تفعيل أهم إعدادات تقوية SSH.',
        whereToRun: 'Ubuntu Linux Server',
      },
    ],
  },
  7: {
    cyberAngle:
      'يجمع منهج Google Cybersecurity وSOC بين مراقبة أجهزة Windows (Event IDs 4624/4625/4688/1102) وبين لغة SQL التي لا غنى عنها لاستخراج الأدلة من ملايين صفوف السجلات.',
    careerRoles: [
      'SOC Analyst (Windows & SIEM Queries)',
      'Security Data Analyst',
      'Active Directory Security Specialist',
    ],
    attackScenarios: [
      {
        title: 'إنشاء حساب باب خلفي ومسح السجل الأمني',
        howItHappens: 'بعد دخول غير مصرح (4624) ينشئ المهاجم حسابًا إداريًا (4720) ثم يمسح السجل (1102).',
        rootCause: 'غياب إرسال السجلات مركزيًا لـ SIEM (Forwarding) خارج الجهاز.',
        howToStopIt: 'إرسال فوري للـ Event Logs لـ SIEM مع تنبيه High لأحداث 4720 و1102.',
      },
      {
        title: 'استمرار صلاحيات موظف مستقيل لشهور',
        howItHappens: 'لم يتم إغلاق حساب VPN أو التطبيق بعد ترك الموظف للعمل فتم استغلاله.',
        rootCause: 'غياب الربط والتدقيق بين نظام HR وقواعد الدخول.',
        howToStopIt: 'استعلامات SQL دورية تربط جدول الموظفين بـ auth_logs (INNER JOIN) وأتمتة Offboarding.',
      },
    ],
    checklist: [
      'فعّل Logging متقدم وSysmon على أجهزة Windows الحساسة.',
      'راقب Event IDs الحرجة: 4624, 4625, 4672, 4688, 4720, 1102.',
      'أرسل السجلات فورًا إلى SIEM حتى لا يضيع الدليل عند مسحه محليًا.',
      'استخدم SQL (SELECT/WHERE/LIKE/JOIN/GROUP BY/HAVING) لفرز السجلات.',
      'امنع تعديل السجلات باستخدام حسابات Read-Only للتحليل.',
    ],
    commonMistakes: [
      {
        mistake: 'الاعتماد على السجل المحلي فقط دون نسخة مركزية.',
        fix: 'أي مهاجم Admin يمسح Event Log المحلي (1102) فورًا.',
      },
      {
        mistake: 'استخدام WHERE مع COUNT(*) بدل HAVING بعد GROUP BY.',
        fix: 'تصفية المجموعات الإحصائية تتم دائمًا بعبارة HAVING.',
      },
      {
        mistake: 'تنفيذ SELECT * على جداول سجلات ضخمة بملايين الصفوف.',
        fix: 'حدد الأعمدة المطلوبة ونطاق زمني واضح (LIMIT / WHERE time >= ...).',
      },
    ],
    practicalChecks: [
      {
        command: 'SELECT source_ip, COUNT(*) AS fails FROM auth_logs WHERE result=\'FAILED\' GROUP BY source_ip HAVING COUNT(*) > 15;',
        description: 'نموذج استعلام SQL يومي لكشف مصادر Brute Force.',
        whereToRun: 'محرر SQL / قاعدة بيانات تدريبية',
      },
    ],
  },
  8: {
    cyberAngle:
      'التشفير هو العمود الفقري لسرية وسلامة الإنترنت؛ كل متخصص أمني لازم يفرق بدون تردد بين Base64 (ترميز)، SHA-256/Argon2id (Hashing)، AES (متماثل)، RSA/ECC (غير متماثل)، وPKI/TLS.',
    careerRoles: [
      'Application Security Engineer',
      'PKI / Cryptography Operations Specialist',
      'Cloud Security Architect',
    ],
    attackScenarios: [
      {
        title: 'كسر سريع لبصمات كلمات مرور مسربة',
        howItHappens: 'تطبيق يخزن كلمات المرور بـ MD5 أو SHA-1 بدون Salt فتُكسر خلال دقائق بـ GPU.',
        rootCause: 'اختيار خوارزمية سريعة قديمة غير مصممة لكلمات المرور.',
        howToStopIt: 'الترحيل الفوري إلى Argon2id أو bcrypt مع Salt فريد وعشوائي لكل مستخدم.',
      },
      {
        title: 'تجاوز التحقق من شهادة TLS أثناء هجوم On-Path',
        howItHappens: 'المستخدم يتجاهل تحذير المتصفح لشهادة Self-Signed فيتم التنصت على بيانات دخوله.',
        rootCause: 'غياب التوعية أو ضعف التحقق في كود التطبيق (verify=False).',
        howToStopIt: 'عدم تعطيل فحص الشهادات أبدًا في الكود + تفعيل HSTS وTLS 1.3.',
      },
    ],
    checklist: [
      'افصل بوضوح بين Encoding وHashing وEncryption في كل مراجعة.',
      'استخدم AES-256-GCM أو ChaCha20 للبيانات، وArgon2id لكلمات المرور.',
      'توقف فورًا عن MD5 وSHA-1 وDES وRC4 وTLS 1.0/1.1.',
      'تحقق من صلاحية ومُصدِر شهادات X.509 وأتمت تجديدها.',
      'احفظ المفاتيح الخاصة في KMS/HSM/Secrets Manager وليس داخل الكود.',
    ],
    commonMistakes: [
      {
        mistake: 'اعتبار Base64 وسيلة لحماية أسرار أو روابط حساسة.',
        fix: 'Base64 ترميز مكشوف لأي شخص؛ استخدم تشفيرًا حقيقيًا بمفتاح.',
      },
      {
        mistake: 'تعطيل التحقق من الشهادات (verify=False) في طلبات API.',
        fix: 'أصلح سلسلة الثقة بدل فتح ثغرة MITM كاملة.',
      },
      {
        mistake: 'تشفير كلمات المرور بدل عمل Hashing بطيء بـ Salt.',
        fix: 'كلمات المرور تُخزن بـ Hash ذي اتجاه واحد فقط (Argon2id/bcrypt).',
      },
    ],
    practicalChecks: [
      {
        command: 'echo -n "verify-me" | sha256sum',
        description: 'توليد بصمة SHA-256 سريعة للتحقق من سلامة النصوص والملفات.',
        whereToRun: 'Ubuntu / WSL Terminal',
      },
    ],
  },
  9: {
    cyberAngle:
      'تطبيقات الويب والـ APIs هي أكثر سطح هجوم مستهدف يوميًا في العالم؛ إتقان قائمة OWASP Top 10:2025 الكاملة يمنحك مهارة مباشرة للعمل في AppSec وPentesting وSecure Coding.',
    careerRoles: [
      'Application Security (AppSec) Engineer',
      'Web Penetration Tester',
      'Secure Full-Stack Developer',
    ],
    attackScenarios: [
      {
        title: 'استغلال IDOR (A01:2025) لسحب بيانات مستخدمين آخرين',
        howItHappens: 'تغيير معرّف ?id=1001 إلى ?id=1002 يعرض بيانات عميل آخر بدون فحص ملكية.',
        rootCause: 'التحقق من تسجيل الدخول فقط ونسيان التحقق من الصلاحية على مستوى السجل.',
        howToStopIt: 'فرض فحص owner_id == session.user_id على السيرفر في كل نقطة نهاية (Endpoint).',
      },
      {
        title: 'ثغرة SQL Injection (A05:2025) في نموذج بحث',
        howItHappens: 'دمج نص البحث مباشرة في استعلام SQL مما يسمح بتغيير المنطق المنفذ.',
        rootCause: 'خلط البيانات بالكود وغياب Prepared Statements.',
        howToStopIt: 'استخدام Parameterized Queries / ORM آمن + أقل صلاحية لمستخدم قاعدة البيانات.',
      },
    ],
    checklist: [
      'فعّل رؤوس أمان HTTP (HSTS, CSP, X-Content-Type-Options) وخصائص Cookies (HttpOnly/Secure/SameSite).',
      'تحقق من الصلاحية والملكية (Authorization) في السيرفر لكل طلب (A01).',
      'اقفل SSRF بقوائم السماح ومنع العناوين الداخلية وMetadata للسحابة.',
      'استخدم Prepared Statements ضد SQLi وOutput Encoding ضد XSS (A05).',
      'طبّق Fail-Closed عند وقوع الأخطاء الاستثنائية ولا تسرب Stack Trace (A10:2025).',
    ],
    commonMistakes: [
      {
        mistake: 'الاعتماد على إخفاء الأزرار في الواجهة الأمامية لمنع صلاحيات Admin.',
        fix: 'أي شخص يرسل الطلب عبر Burp Suite أو curl؛ التحقق يجب أن يكون في Backend.',
      },
      {
        mistake: 'بناء Blocklist لكلمات مثل SELECT أو <script> لمنع الحقن.',
        fix: 'التزم بالحل الجذري: Prepared Statements وOutput Encoding.',
      },
      {
        mistake: 'حفظ رمز الجلسة أو بيانات حساسة بدون HttpOnly أو بوضع Fail-Open في catch.',
        fix: 'طبّق Fail-Closed واحمِ الجلسة بإعدادات أمان كاملة.',
      },
    ],
    practicalChecks: [
      {
        command: 'curl -I https://example.com',
        description: 'فحص سريع لرؤوس استجابة HTTP والتحقق من وجود HSTS وCSP وnosniff.',
        whereToRun: 'Terminal (فقط مواقع مصرح لك بفحصها)',
      },
    ],
  },
  10: {
    cyberAngle:
      'تحولت معظم الشركات إلى AWS/Azure/GCP والحاويات Docker؛ لذلك أصبحت مهارات Shared Responsibility وCloud IAM وDevSecOps شرطًا متكررًا في إعلانات الوظائف.',
    careerRoles: [
      'Cloud Security Engineer',
      'DevSecOps Engineer',
      'Container / Platform Security Analyst',
    ],
    attackScenarios: [
      {
        title: 'استنزاف فاتورة سحابية بعد رفع Access Key على Git',
        howItHappens: 'مفاتيح وصول عامة بصلاحية Admin تُرصد آليًا وتُستخدم لإنشاء سيرفرات تعدين.',
        rootCause: 'تخزين مفاتيح طويلة العمر في الكود وغياب Secret Scanning.',
        howToStopIt: 'IAM Roles مؤقتة + Secret Scanning في CI/CD + تدوير فوري + تنبيهات تكلفة.',
      },
      {
        title: 'Container Escape من حاوية مشغّلة بـ root',
        howItHappens: 'ثغرة في تطبيق ويب داخل حاوية مرتبطة بـ docker.sock تعطي تحكمًا بالمضيف.',
        rootCause: 'انتهاك مبدأ Least Privilege داخل إعداد Docker.',
        howToStopIt: 'تشغيل بمستخدم غير root + صورة Alpine/Distroless + منع --privileged وdocker.sock.',
      },
    ],
    checklist: [
      'فعّل MFA على Root Account للسحابة وتجنب استخدامه يوميًا.',
      'أغلق Public Access على جميع Storage Buckets الافتراضيًا.',
      'طبّق Least Privilege في سياسات Cloud IAM بدون * مفتوحة.',
      'شغّل حاويات Docker بمستخدم غير root وافحصها بأداة مثل Trivy.',
      'ادمج Secret Scanning وSAST وDependency Scanning داخل CI/CD.',
    ],
    commonMistakes: [
      {
        mistake: 'افتراض إن مزود السحابة مسؤول عن تأمين ملفاتك وصلاحياتك.',
        fix: 'البيانات والهويات والإعدادات دائمًا مسؤولية العميل (Security IN the Cloud).',
      },
      {
        mistake: 'نسخ ملف .env داخل Docker Image أثناء البناء.',
        fix: 'مرّر الأسرار وقت التشغيل فقط من Secrets Manager.',
      },
      {
        mistake: 'الاعتماد على حذف المفتاح من Commit جديد بعد تسريبه على Git.',
        fix: 'غيّر المفتاح وأبطله فورًا (Revoke & Rotate).',
      },
    ],
    practicalChecks: [
      {
        command: 'trivy image my-app:1.0.0',
        description: 'فحص صورة Docker بحثًا عن ثغرات CVE في المكتبات قبل النشر للإنتاج.',
        whereToRun: 'Terminal / خط CI/CD (بعد تثبيت Trivy)',
      },
    ],
  },
  11: {
    cyberAngle:
      'الأتمتة بـ Python تضاعف إنتاجية محلل SOC ومدير الأنظمة: بدل قراءة ملفات ضخمة يدويًا، تكتب أدوات FIM واستخراج IoCs وتقارير JSON/CSV في دقائق.',
    careerRoles: [
      'Security Automation Engineer',
      'Detection Engineer',
      'SOC Analyst (Python Scripting)',
    ],
    attackScenarios: [
      {
        title: 'انهيار سكربت فحص أثناء حادثة بسبب ملف سجل مشوه',
        howItHappens: 'مهاجم يرسل بايتات غير صالحة في طلب HTTP أو يملأ سجلًا بحجم ضخم فتنهار أداة التحليل.',
        rootCause: 'استخدام f.read() بدون Streaming وغياب errors="replace".',
        howToStopIt: 'قراءة سطرًا بسطر مع encoding="utf-8", errors="replace" وتفادي استهلاك الرام.',
      },
      {
        title: 'ثغرة Path Traversal داخل أداة عرض تقارير داخلية',
        howItHappens: 'تمرير ../../etc/shadow يسمح بقراءة ملفات خارج مجلد التقارير.',
        rootCause: 'الوثوق باسم الملف القادم من المستخدم بدون resolve().is_relative_to().',
        howToStopIt: 'تحقق صارم من المسار النهائي باستخدام pathlib مع رفض أي خروج عن المجلد المسموح.',
      },
    ],
    checklist: [
      'اقرأ ملفات السجل بـ Streaming داخل with open(...).',
      'احسب SHA-256 بالوضع الثنائي "rb" وبأجزاء ثابتة (Chunks).',
      'تحقق من صحة IP بعد استخراجه بـ Regex عبر وحدة ipaddress.',
      'أخرج التقارير بـ JSON/CSV مع توقيت UTC ISO 8601.',
      'احمِ أدواتك نفسها ضد Path Traversal وCommand Injection (shell=False).',
    ],
    commonMistakes: [
      {
        mistake: 'فتح ملف تنفيذي بوضع النص "r" عند حساب البصمة.',
        fix: 'افتح دائمًا بـ "rb" لضمان مطابقة البصمة مع sha256sum.',
      },
      {
        mistake: 'استخدام subprocess(..., shell=True) مع مدخل مستخدم.',
        fix: 'مرر الأوامر كقائمة معاملات مع shell=False.',
      },
      {
        mistake: 'حفظ ملف Baseline داخل نفس المجلد المكشوف الذي تراقبه.',
        fix: 'خزّن البصمة المرجعية في موقع محمي للقراءة فقط أو خارج الخادم.',
      },
    ],
    practicalChecks: [
      {
        command: 'python3 -m pip check && python3 -c "import hashlib, json, re, ipaddress; print(\'OK\')"',
        description: 'التأكد من جاهزية الوحدات القياسية اللازمة لبناء أدوات Python الدفاعية.',
        whereToRun: 'Terminal / PowerShell',
      },
    ],
  },
  12: {
    cyberAngle:
      'تمثل هذه الوحدة قلب النطاق الرابع في CompTIA Security+ SY0-701 (وزنه الأكبر 28%) ووظيفة البداية الأشهر عالميًا: SOC Analyst.',
    careerRoles: [
      'SOC Analyst (Tier 1 / 2 / 3)',
      'Detection Engineer (SIEM/SPL/KQL)',
      'Threat Hunter',
    ],
    attackScenarios: [
      {
        title: 'مرور هجوم حقيقي بصمت وسط آلاف False Positives',
        howItHappens: 'فريق SOC غارق في Alert Fatigue من قواعد SIEM غير مضبوطة فيفوّت تنبيه Fileless.',
        rootCause: 'غياب Rule Tuning ونقص رؤية EDR على سلوك العمليات.',
        howToStopIt: 'ضبط دوري للقواعد + دمج SIEM مع EDR وUEBA + Playbooks واضحة.',
      },
      {
        title: 'تنفيذ PowerShell مشفر بعد فتح مرفق بريد إلكتروني',
        howItHappens: 'مستند Office يشغّل سكربت في الذاكرة يتصل بخادم C2 دون ترك ملف فيروس على القرص.',
        rootCause: 'الاعتماد على Legacy AV فقط دون رصد Process Tree.',
        howToStopIt: 'تفعيل EDR/Sysmon ورصد تسلسل winword.exe → powershell.exe وعزل الجهاز فورًا.',
      },
    ],
    checklist: [
      'توحيد التوقيت عبر NTP/UTC على كل الأنظمة المرسلة لـ SIEM.',
      'تطبيق Playbook Triage لتحديد True/False Positive بسرعة.',
      'ربط مصادر متعددة (Firewall + AD + EDR + DNS) في قواعد Correlation.',
      'أتمتة إثراء التنبيهات وحظر IoCs المؤكدة عبر SOAR.',
      'إجراء جلسات Threat Hunting دورية بفرضيات واضحة.',
    ],
    commonMistakes: [
      {
        mistake: 'رفع كل السجلات إلى SIEM بدون خطة فتتضاعف الضوضاء والتكلفة.',
        fix: 'ابدأ بالسجلات الأعلى قيمة أمنية (Auth, DNS, Firewall, EDR, CloudTrail).',
      },
      {
        mistake: 'إغلاق التنبيه بدون توثيق سبب تصنيفه كـ False Positive.',
        fix: 'سجّل الدليل والسبب لتسهيل التدقيق وتحسين القواعد مستقبلًا.',
      },
      {
        mistake: 'الاعتماد على توقيع الملف فقط وإهمال سلوك العمليات.',
        fix: 'ارصد السلوكيات المشبوهة مثل LOLBins والاتصالات الدورية (Beaconing).',
      },
    ],
    practicalChecks: [
      {
        command: 'Triage: Scope → Severity → True/False Positive → Containment → Escalate',
        description: 'التسلسل القياسي لتقييم أي تنبيه يصل لـ SOC Tier 1.',
        whereToRun: 'نظام التذاكر ومنصة SIEM',
      },
    ],
  },
  13: {
    cyberAngle:
      'الاستجابة المنظمة للحوادث (IR) والتحليل الجنائي الرقمي (DFIR) يحميان المؤسسة من الانهيار المالي والقانوني وقت الأزمات الحقيقية، مع توثيق لا يقبل الشك.',
    careerRoles: [
      'Incident Responder (CSIRT)',
      'Digital Forensics Analyst (DFIR)',
      'Malware / Evidence Specialist',
    ],
    attackScenarios: [
      {
        title: 'تلف دليل رقمي أثناء التحقيق بسبب العمل على الأصل',
        howItHappens: 'تشغيل برنامج تحليل على القرص الأصلي غيّر أوقات الوصول وبصمة SHA-256.',
        rootCause: 'تجاهل Write Blocker وForensic Image.',
        howToStopIt: 'نسخ Bit-stream محمي بـ Write Blocker وحساب SHA-256 قبل وبعد كل عملية.',
      },
      {
        title: 'ضياع تسلسل الحادثة بسبب اختلاف المناطق الزمنية',
        howItHappens: 'دمج سجلات UTC مع سجلات بتوقيت محلي دون تحويل يقلب ترتيب الهجوم.',
        rootCause: 'عدم توحيد الساعات إلى UTC أثناء التحقيق.',
        howToStopIt: 'تحويل كل السجلات في Autopsy والخط الزمني لـ UTC وتوثيق أي Clock Skew.',
      },
    ],
    checklist: [
      'امشِ وفق المراحل الست: Preparation → Detection → Containment → Eradication → Recovery → Lessons Learned.',
      'اجمع الأدلة حسب RFC 3227 Order of Volatility (RAM والشبكة قبل القرص).',
      'وثّق بصمة SHA-256 لكل دليل واستخدم Write Blocker.',
      'املأ نموذج Chain of Custody بلا أي فجوة زمنية.',
      'افصل Fact عن Assessment في تقرير الحادثة النهائي.',
    ],
    commonMistakes: [
      {
        mistake: 'فصل الكهرباء عن السيرفر المصاب فور الاشتباه بدل عزله شبكيًا.',
        fix: 'فصل الشبكة يحفظ بيانات الرام النشطة اللازمة للتحقيق.',
      },
      {
        mistake: 'كتابة اتهامات قطعية في التقرير بدون دليل تقني مباشر.',
        fix: 'استخدم لغة موضوعية مرتبطة بسجلات وطوابع زمنية UTC.',
      },
      {
        mistake: 'استعادة النسخة الاحتياطية قبل إزالة الثغرة الأصلية.',
        fix: 'Eradication (سد الثغرة) يجب أن يكتمل قبل Recovery لمنع إعادة الاختراق.',
      },
    ],
    practicalChecks: [
      {
        command: 'sha256sum evidence_copy.img > evidence_copy.sha256 && sha256sum -c evidence_copy.sha256',
        description: 'إنشاء والتحقق من بصمة الدليل الرقمي لضمان عدم تعديله.',
        whereToRun: 'Ubuntu / WSL Terminal',
      },
    ],
  },
  14: {
    cyberAngle:
      'تمثل النطاق الخامس في Security+ SY0-701 (20%): فهم المخاطر والأطر التنظيمية (NIST CSF 2.0 وISO 27001) هو الجسر بين العمل التقني والإدارة التنفيذية وبناء مسارك المهني.',
    careerRoles: [
      'GRC Analyst / Compliance Auditor',
      'Risk Management Specialist',
      'Information Security Manager / vCISO',
    ],
    attackScenarios: [
      {
        title: 'توقف خدمة حرجة لأيام لغياب اختبار النسخ الاحتياطي',
        howItHappens: 'اكتشفت الشركة بعد حادثة أن النسخ الاحتياطية تالفة ولا تحقق RTO المطلوب.',
        rootCause: 'غياب اختبارات BCP/DRP الدورية.',
        howToStopIt: 'إجراء تدريبات استعادة دورية ومقارنة الوقت الفعلي مع RTO/RPO.',
      },
      {
        title: 'غرامة تنظيمية بسبب معالجة غير مطابقة للبيانات الشخصية',
        howItHappens: 'جمع وحفظ بيانات عملاء بلا تشفير أو سياسة احتفاظ واضحة (Retention Policy).',
        rootCause: 'فصل فريق التطوير عن متطلبات GDPR/PCI-DSS وحوكمة NIST.',
        howToStopIt: 'إشراك GRC من بداية المشروع وتطبيق سياسات تصنيف وحماية البيانات.',
      },
    ],
    checklist: [
      'احسب SLE وALE للأصول الحرجة لترتيب استثمارات الأمان.',
      'اربط جميع ضوابط الشركة بوظائف NIST CSF 2.0 الست.',
      'حدد RTO وRPO واضحين لكل نظام إنتاجي واختبر الاستعادة.',
      'وثّق سياسات AUP وPassword وData Retention بشكل واضح ومراجَع.',
      'ابنِ خطة 90 يوم للتحضير لشهادة Security+ ومشاريع GitHub حقيقية.',
    ],
    commonMistakes: [
      {
        mistake: 'الإنفاق على أداة حماية أغلى من الخسارة المتوقعة (ALE).',
        fix: 'دائمًا اربط ميزانية الأمان بتحليل مخاطر كمي أو نوعي واضح.',
      },
      {
        mistake: 'الاعتماد على شهادة واحدة دون بناء Portfolio عملي.',
        fix: 'الشهادات + مشاريع Python/PCAP/PortSwigger العملية هي المعادلة الفائزة.',
      },
      {
        mistake: 'الخلط بين الأمان الحقيقي والالتزام الورقي (Checkbox Compliance).',
        fix: 'الامتثال حد أدنى؛ استهدف دائمًا فعالية الضوابط عبر الاختبار والمراقبة.',
      },
    ],
    practicalChecks: [
      {
        command: 'NIST CSF 2.0: Govern → Identify → Protect → Detect → Respond → Recover',
        description: 'إطار المراجعة الاستراتيجية لأي برنامج أمن سيبراني مؤسسي.',
        whereToRun: 'تقييم جاهزية المؤسسة (Gap Assessment)',
      },
    ],
  },
};
