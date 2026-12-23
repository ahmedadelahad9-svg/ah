import type { Module } from '../types/academy';

export const MODULES_PART_2: Module[] = [
  {
    id: 6,
    slug: 'linux-security-cli',
    title: 'أمان نظام Linux وسطر الأوامر (CLI)',
    englishTitle: 'Linux Security, Permissions & Log Auditing',
    category: 'systems',
    difficulty: 'متوسط',
    summary:
      'العمود الفقري لمهندسي الأمن السيبراني (roadmap.sh + Google Cybersecurity Course 4): هيكل النظام، الصلاحيات rwx وSUID، مطاردة الاختراقات في السجلات بـ grep/awk، وتأمين SSH.',
    estimatedHours: 4,
    lessons: [
      {
        id: 'm6-l1',
        moduleId: 6,
        order: 1,
        title: 'هيكل نظام Linux والمستخدمون ومبدأ sudo',
        englishSubtitle: 'Linux Filesystem, Users, Groups & Sudo',
        durationMinutes: 15,
        summary:
          'ليه معظم السيرفرات وأدوات الأمان بتشتغل بـ Linux، وإزاي تدير المجلدات الحساسة والحسابات بدون استخدام root مباشرة.',
        explanation: [
          'Linux هو نظام تشغيل مفتوح المصدر يعتمد على نواة Linux Kernel، وبيشغل أغلب سيرفرات الويب والسحابة وأدوات الأمن السيبراني في العالم. على عكس Windows، مفيش أقراص C: أو D:؛ كل شيء بيبدأ من الجذر / (Root Directory). أهم المجلدات الأمنية: /etc (ملفات الإعدادات زي passwd وshadow وsshd_config)، /var/log (ملفات السجلات)، /home (مجلدات المستخدمين)، و/tmp (ملفات مؤقتة غالبًا المهاجمين بيحطوا فيها أدواتهم).',
          'في Linux يوجد حساب مدير كامل اسمه root (معرّفه UID = 0) عنده صلاحية مطلقة على النظام. الشغل اليومي بـ root غلط كبير لأن أي خطأ أو كود خبيث يمسح أو يسيطر على النظام كله. البديل الآمن هو حساب عادي مع استخدام sudo (Superuser Do) لتنفيذ أمر محدد بصلاحية مرتفعة وبتسجيل الأمر في السجلات.',
          'كلمات المرور مش متخزنة في /etc/passwd (ده بيخزن أسماء المستخدمين فقط وهو قابل للقراءة)، وإنما بصيغة Hashed داخل /etc/shadow المحمي للقراءة من root فقط.',
        ],
        realWorldExample: {
          title: 'تتبع استغلال أمر sudo مشبوه في السجل',
          story:
            'فريق الدفاع لاحظ محاولة قراءة /etc/shadow وتعديل /etc/crontab. لأن السيرفر منع تسجيل الدخول المباشر بـ root وفرض sudo، سجل /var/log/auth.log أوضح بالظبط أنهي مستخدم عادي نفّذ الأمر وإمتى.',
          takeaway:
            'استخدام حسابات فردية + sudo يحقق مبدأ Accountability ويمنع إخفاء أثر الفاعل.',
        },
        terms: [
          {
            term: 'UID 0 (root)',
            meaning: 'الحساب الأعلى صلاحية في أنظمة Linux القادر على قراءة وتعديل وحذف أي ملف.',
          },
          {
            term: 'sudo',
            meaning: 'أمر يسمح لمستخدم مخول بتنفيذ أوامر محددة بصلاحيات مرتفعة مع تسجيلها.',
          },
          {
            term: '/etc/shadow',
            meaning: 'ملف حساس يحتوي على بصمات كلمات مرور المستخدمين ويُمنع قراءته لغير root.',
          },
          {
            term: '/var/log',
            meaning: 'المجلد الرئيسي الذي يخزن سجلات النظام والدخول والخدمات في Linux.',
          },
        ],
        codeExample: {
          label: 'أوامر استكشاف الهوية والملفات الحساسة في Linux',
          language: 'bash',
          code: `whoami && id            # معرفة المستخدم الحالي والمجموعات
pwd && ls -la           # عرض المجلد الحالي وكل الملفات بما فيها المخفية
ls -l /etc/passwd /etc/shadow
sudo cat /etc/sudoers   # فحص من لديه صلاحية sudo (بحذر)`,
          explanation:
            'دي أول أوامر بيشغلها أي محلل أمني أول ما يدخل سيرفر Linux عشان يعرف حدود صلاحياته.',
        },
        practicalTask: {
          title: 'التعرف على مسارات النظام الحساسة في Ubuntu/WSL',
          steps: [
            'افتح Ubuntu أو WSL ونفّذ whoami وid وpwd.',
            'شغّل ls -l /etc/shadow وتأكد إن نظام التشغيل بيرفض قراءته بدون sudo.',
            'نفّذ ls /var/log عشان تشوف ملفات السجل الموجودة على جهازك.',
          ],
          expectedOutcome:
            'هتتأكد عمليًا إن Linux بيحمي الملفات الحساسة تلقائيًا بصلاحيات النظام.',
        },
        reviewPoints: [
          '/etc/passwd متاح للقراءة لمعرفة المستخدمين، و/etc/shadow محمي لبصمات كلمات المرور.',
          'مجلد /tmp يُراقب دائمًا في التحقيقات لأن المهاجمين يضعون فيه سكربتاتهم المؤقتة.',
          'استخدم sudo بأقل صلاحية (Least Privilege) وتجنب التشغيل الدائم بحساب root.',
        ],
      },
      {
        id: 'm6-l2',
        moduleId: 6,
        order: 2,
        title: 'صلاحيات الملفات rwx وchmod وخطر chmod 777 وSUID',
        englishSubtitle: 'File Permissions, Octal Notation, chown & SUID',
        durationMinutes: 16,
        summary:
          'إزاي تفك شفرة سطر -rw-r----- وتحسب الأرقام الثمانية (755/600)، وليه chmod 777 ثغرة أمنية خطيرة.',
        explanation: [
          'كل ملف أو مجلد في Linux ليه مالك (Owner) ومجموعة (Group) وباقي الناس (Others)، ولكل فئة تلات صلاحيات: r (قراءة = 4)، w (كتابة = 2)، وx (تنفيذ = 1). لما تشوف -rw-r----- معناه: المالك يقرأ ويكتب (4+2=6)، المجموعة تقرأ فقط (4)، وباقي الناس ممنوعين (0) — يعني 640.',
          'الأمر chmod بيغير الصلاحيات (مثل chmod 600 ~/.ssh/authorized_keys عشان محدش غير المالك يقرأ أو يعدل مفتاح SSH)، والأمر chown بيغير المالك أو المجموعة. استخدام chmod 777 معناه فتح القراءة والكتابة والتنفيذ للكل، وده خطأ قاتل على ملفات السيرفر أو السكربتات لأنه يسمح لأي مستخدم مخترق يحقن كود خبيث.',
          'من أخطر آليات تصعيد الصلاحيات (Privilege Escalation) هي ملفات SUID (حرف s مكان x في خانة المالك): لما ملف يملك SUID بيشتغل بصلاحيات مالكه (ولو المالك root فأي شخص يشغله بياخد صلاحية root لحظيًا). لذلك المحللون بيبحثوا دائمًا عن ملفات SUID الغريبة بأمر find.',
        ],
        realWorldExample: {
          title: 'تصعيد صلاحيات عبر سكربت Cron بصلاحية 777',
          story:
            'مدير سيرفر عمل سكربت نسخ احتياطي بيشتغل كل ساعة بحساب root، لكنه ادّاله صلاحية 777 لتفادي أخطاء التشغيل. مهاجم دخل بحساب زائر محدود، عدّل السكربت وأضاف أمر ينشئ حساب مدير جديد، فحصل على سيطرة كاملة على السيرفر.',
          takeaway:
            'السكربتات اللي بتشتغل بـ root أو Cron لازم تكون مملوكة لـ root وبصلاحية 700 أو 750 كحد أقصى.',
        },
        terms: [
          {
            term: 'chmod',
            meaning: 'أمر تعديل صلاحيات القراءة والكتابة والتنفيذ للملفات والمجلدات.',
          },
          {
            term: 'chown',
            meaning: 'أمر تغيير مالك الملف أو المجموعة التي ينتمي إليها.',
          },
          {
            term: 'SUID',
            meaning: 'صلاحية خاصة تسمح بتشغيل الملف بصلاحيات مالكه الأصلي وليس المستخدم الذي شغّله.',
          },
          {
            term: 'Privilege Escalation',
            meaning: 'استغلال خطأ إعداد أو ثغرة لرفع الصلاحيات من مستخدم عادي إلى مدير/root.',
          },
        ],
        codeExample: {
          label: 'تأمين الصلاحيات والبحث عن ملفات SUID المشبوهة',
          language: 'bash',
          code: `# قفل ملف حساس على المالك فقط (قراءة وكتابة)
chmod 600 secret_config.env
# تغيير المالك والمجموعة
sudo chown www-data:www-data /var/www/app.py
# البحث عن كل ملفات SUID في النظام (مهم في التدقيق الأمني)
find / -perm -4000 -type f 2>/dev/null`,
          explanation:
            'الأمر find الأخير بيكتشف كل ملفات SUID وتوجيه 2>/dev/null بيخفي رسائل Permission denied عشان النتيجة تبقى صافية.',
        },
        practicalTask: {
          title: 'تطبيق Least Privilege على ملف تدريب',
          steps: [
            'أنشئ ملف تجريبي: touch notes.txt وشغّل ls -l notes.txt.',
            'غيّر صلاحياته لـ chmod 600 notes.txt وتحقق إن الصيغة بقت -rw-------.',
            'حوّل الصلاحية 750 و644 لمعنى كتابي (مين يقرأ ومين يكتب ومين ينفذ).',
          ],
          expectedOutcome:
            'هتقرأ أي صلاحيات Linux في ثانية وتكتشف فورًا الملفات المفتوحة بزيادة.',
        },
        reviewPoints: [
          'احفظ الأرقام: r=4, w=2, x=1 (مثال: 755 للمجلدات والسكربتات، 600 للمفاتيح والأسرار).',
          'chmod 777 مرفوض تمامًا في بيئات الإنتاج.',
          'مراجعة ملفات SUID وCron Jobs جزء أساسي من فحص تصعيد الصلاحيات.',
        ],
      },
      {
        id: 'm6-l3',
        moduleId: 6,
        order: 3,
        title: 'تحليل السجلات بـ grep/awk وتأمين خدمة SSH',
        englishSubtitle: 'Log Hunting (grep/awk/pipes) & SSH Hardening',
        durationMinutes: 16,
        summary:
          'إزاي تصطاد محاولات الاختراق من ملف auth.log في سطر واحد باستخدام Pipes، وإزاي تقفل أبواب الاختراق في SSH.',
        explanation: [
          'القوة الحقيقية لسطر أوامر Linux هي دمج الأوامر بالأنبوب | (Pipe) بحيث ناتج أمر يدخل كمدخل للأمر اللي بعده. أشهر أدوات تحليل السجلات هي: grep (البحث عن نص أو نمط)، awk (استخراج عمود معين زي عنوان IP)، sort وuniq -c (الفرز وعد التكرارات)، head/tail (أول أو آخر سطور)، وsha256sum (حساب بصمة الملف).',
          'في توزيعات Ubuntu/Debian سجل محاولات الدخول موجود في /var/log/auth.log. بأمر واحد نقدر نعد أكتر عنوان IP فشل في تسجيل الدخول (Brute Force): نقرأ السطور اللي فيها Failed password، نطلع عمود الـ IP، نرتب، ونعد التكرار.',
          'بعد ما ترصد الهجمات دي، لازم تؤمن خدمة SSH في ملف /etc/ssh/sshd_config: قفل الدخول المباشر بـ root (PermitRootLogin no)، إلغاء كلمات المرور واعتماد المفاتيح فقط (PasswordAuthentication no)، تغيير أو تقييد المستخدمين المسموح لهم (AllowUsers)، وتفعيل أداة زي Fail2ban تحظر الـ IP تلقائيًا بعد عدة محاولات فاشلة.',
        ],
        realWorldExample: {
          title: 'كشف 4,200 محاولة Brute Force في دقيقة',
          story:
            'محلل لاحظ بطء في سيرفر Linux. باستخدام أمر grep | awk | sort | uniq -c على /var/log/auth.log اكتشف 4,200 محاولة فاشلة خلال ساعة من عنوان IP واحد. تم حظره بـ UFW وتفعيل الدخول بالمفاتيح فقط (SSH Keys).',
          takeaway:
            'إتقان Pipes في Linux بيخليك تحلل ملفات سجلات بمئات الميجابايت من غير ما تحتاج واجهة رسومية.',
        },
        terms: [
          {
            term: 'Pipe (|)',
            meaning: 'رمز يمرر مخرجات أمر ما كمدخلات مباشرة للأمر التالي لبناء سلسلة معالجة.',
          },
          {
            term: 'grep',
            meaning: 'أداة بحث نصية قوية داخل الملفات والأنماط باستخدام التعبيرات القياسية.',
          },
          {
            term: 'SSH Hardening',
            meaning: 'تعطيل الدخول بـ root وكلمات المرور واستبدالها بمفاتيح تشفير مع تقييد الوصول.',
          },
          {
            term: 'Fail2ban',
            meaning: 'خدمة دفاعية تراقب السجلات وتحظر عناوين IP التي تكرر المحاولات الفاشلة تلقائيًا.',
          },
        ],
        codeExample: {
          label: 'صيد أكثر عناوين IP مهاجمة في auth.log + إعدادات تأمين SSH',
          language: 'bash',
          code: `# استخراج أكثر 5 عناوين IP فشلت في دخول SSH
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -5

# حساب البصمة الرقمية للتحقق من سلامة ملف
sha256sum suspicious.sh

# أهم سطور التأمين داخل /etc/ssh/sshd_config
PermitRootLogin no
PasswordAuthentication no
MaxAuthTries 3`,
          explanation:
            'الأمر الأول يفلتر السطور الفاشلة، يستخرج الـ IP، يفرز ويعد، ويرتب تنازليًا لإظهار أكبر مهاجم فورًا.',
        },
        practicalTask: {
          title: 'بناء Pipeline تحليل لملف نصي تجريبي',
          steps: [
            'أنشئ ملف sample.log فيه 6 سطور دخول (بعضها Failed وبعضها Accepted من IPs مكررة).',
            'شغّل grep "Failed" sample.log | wc -l لمعرفة عدد المحاولات الفاشلة.',
            'احسب البصمة بـ sha256sum sample.log، غيّر حرفًا واحدًا وأعد الحساب لتلاحظ اختلاف البصمة بالكامل.',
          ],
          expectedOutcome:
            'هتطبق بنفسك أساس عمل محلل SOC داخل سطر أوامر Linux.',
        },
        reviewPoints: [
          'sort لازم تسبق uniq -c عشان تعد التكرارات المتجاورة صح.',
          'PasswordAuthentication no + PermitRootLogin no من أهم خطوات تأمين أي سيرفر Linux.',
          'منصة OverTheWire: Bandit هي أفضل تدريب عملي حقيقي لتثبيت أوامر Linux.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm6-q1',
        question: 'ما هي القيمة الرقمية المناسبة لصلاحية ملف يجب أن يقرأه ويكتبه المالك فقط دون المجموعة أو الآخرين؟',
        options: ['777', '644', '600', '755'],
        correctIndex: 2,
        explanation: '6 = قراءة (4) + كتابة (2) للمالك، و0 و0 تعني لا صلاحية للمجموعة ولا لباقي المستخدمين.',
      },
      {
        id: 'm6-q2',
        question: 'أين يتم تخزين بصمات كلمات مرور المستخدمين المحمية في أنظمة Linux الحديثة؟',
        options: ['/etc/passwd', '/etc/shadow', '/var/log/auth.log', '/tmp/users'],
        correctIndex: 1,
        explanation: 'ملف /etc/shadow يحتوي على كلمات المرور المشفرة بـ Hash وهو مقصور على قراءة root فقط.',
      },
      {
        id: 'm6-q3',
        question: 'أي خيار في إعدادات SSH (/etc/ssh/sshd_config) يمنع المهاجمين من تنفيذ Brute Force على كلمات المرور؟',
        options: [
          'PermitRootLogin yes',
          'PasswordAuthentication no',
          'chmod 777 /etc/ssh',
          'EnableTelnet yes',
        ],
        correctIndex: 1,
        explanation: 'تعطيل المصادقة بكلمة المرور وإجبار الدخول بمفاتيح SSH Keys يحمي من تخمين كلمات المرور تمامًا.',
      },
    ],
  },
  {
    id: 7,
    slug: 'windows-security-sql-logs',
    title: 'أمان نظام Windows ولغة SQL لتحليل السجلات',
    englishTitle: 'Windows Event IDs & SQL for Security Analysts',
    category: 'systems',
    difficulty: 'متوسط',
    summary:
      'مهارتين أساسيتين من منهج Google Cybersecurity وSOC: مراقبة أحداث Windows الحساسة (Event IDs 4624/4625/4688)، واستخدام SQL للبحث في ملايين السجلات.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm7-l1',
        moduleId: 7,
        order: 1,
        title: 'نموذج أمان Windows وتحليل Event Viewer IDs',
        englishSubtitle: 'UAC, Defender, Active Directory & Event IDs',
        durationMinutes: 15,
        summary:
          'أهم آليات حماية Windows، وإيه أرقام الأحداث اللي أي محلل SOC بيراقبها فورًا عشان يلقط اختراق.',
        explanation: [
          'في بيئات الشركات أغلب أجهزة الموظفين شغالة بنظام Windows مرتبط بـ Active Directory (AD) لإدارة الحسابات والسياسات المركزية (Group Policy). من أهم ضوابط الحماية المحلية: UAC (User Account Control لمنع البرامج من أخذ صلاحيات Admin بصمت)، Windows Defender / EDR، BitLocker (تشفير القرص بالكامل)، وPowerShell Execution Policy مع Logging لمراقبة الأوامر المخفية.',
          'نظام Event Viewer بيسجل كل نشاط داخل Windows تحت فئات Application وSystem وSecurity. كمحلل أمن سيبراني لازم تعرف أهم أرقام الأحداث (Event IDs): 4624 (تسجيل دخول ناجح)، 4625 (محاولة دخول فاشلة — تكرارها يعني Brute Force)، 4672 (منح صلاحيات Admin خاصة لجلسة)، 4688 (إنشاء عملية Process جديدة مع سطر الأوامر)، 4720 (إنشاء حساب مستخدم جديد)، و1102 (مسح سجل الأمان — مؤشر خطر شديد!).',
          'في المراقبة الحقيقية للشركات بنضيف Sysmon (أداة مجانية من Microsoft) لأنها بتسجل تفاصيل أدق بكتير زي الاتصالات الشبكية للعمليات وإنشاء الملفات وتعديلات Registry.',
        ],
        realWorldExample: {
          title: 'كشف إنشاء حساب خفي بعد محاولات فاشلة',
          story:
            'ظهرت 150 رسالة Event ID 4625 تلتها رسالة 4624 ناجحة، وبعدها بدقيقتين فقط Event ID 4720 (إنشاء حساب مستخدم جديد باسم backup_adm) ثم 1102 (مسح السجل). تسلسل الأرقام ده كشف الاختراق بالكامل في نظام SIEM.',
          takeaway:
            'ربط تسلسل Event IDs ببعض (Correlation) أقوى بكتير من فحص حدث واحد معزول.',
        },
        terms: [
          {
            term: 'Active Directory',
            meaning: 'خدمة دليل مركزية من Microsoft لإدارة المستخدمين والأجهزة وسياسات الأمان.',
          },
          {
            term: 'Event ID 4625 / 4624',
            meaning: '4625 محاولة دخول فاشلة، و4624 تسجيل دخول ناجح في Windows Security Log.',
          },
          {
            term: 'Event ID 1102',
            meaning: 'حدث خطير يفيد بأن سجل التدقيق الأمني في Windows تم مسحه.',
          },
          {
            term: 'Sysmon',
            meaning: 'أداة رسمية من Microsoft تسجل أنشطة العمليات والشبكة والملفات بدقة عالية للرصد.',
          },
        ],
        practicalTask: {
          title: 'استكشاف Event Viewer على جهاز Windows',
          steps: [
            'اضغط زر Start واكتب Event Viewer وافتحه.',
            'افتح Windows Logs ثم Security (أو System لو مش Administrator).',
            'استخدم Filter Current Log للبحث عن الرقم 4624 أو 4625 واقرأ تفاصيل Logon Type.',
          ],
          expectedOutcome:
            'هتعرف توصل لأهم مصدر أدلة في أجهزة Windows بدل ما تعتمد على التخمين.',
        },
        reviewPoints: [
          'Event ID 4625 + 4624 قد يدل على نجاح هجوم تخمين كلمة مرور.',
          'Event ID 1102 (مسح السجل) يستوجب تحقيقًا فوريًا.',
          'BitLocker يحمي سرية القرص لو اللابتوب اتسرق.',
        ],
      },
      {
        id: 'm7-l2',
        moduleId: 7,
        order: 2,
        title: 'أساسيات SQL لتحقيق المحللين في السجلات (SELECT / WHERE / LIKE)',
        englishSubtitle: 'SQL Filtering for Security Logs',
        durationMinutes: 15,
        summary:
          'ليه شهادة Google Cybersecurity خصصت وحدة كاملة لـ SQL؟ عشان تطلع الأحداث المشبوهة من قواعد البيانات بسرعة.',
        explanation: [
          'SQL (Structured Query Language) هي اللغة القياسية للتعامل مع قواعد البيانات العلائقية. في الأمن السيبراني السجلات الضخمة بتتحفظ كتير في جداول: أعمدة (مثل username، ip_address، event_time، status) وصفوف (كل سجل حدث).',
          'بأمر بسيط تقدر تفلتر آلاف الصفوف في لحظة: SELECT لتحديد الأعمدة المطلوبة، FROM لتحديد اسم الجدول، WHERE لوضع شرط التصفية (مثل status = \'FAILED\')، AND / OR / NOT لدمج أكتر من شرط، وLIKE مع % للبحث عن نمط (مثال: ip_address LIKE \'10.0.%\' أو بحث عن محاولة خارجية).',
          'لتحديد نطاق زمني (مثلًا خارج ساعات العمل الرسمية أو أثناء ليلة الحادثة)، بنستخدم BETWEEN وORDER BY لترتيب النتائج زمنيًا.',
        ],
        realWorldExample: {
          title: 'رصد محاولات دخول خارج أوقات العمل عبر SQL',
          story:
            'شركة سجلت آلاف محاولات الدخول يوميًا في جدول login_attempts. محلل الأمن كتب استعلام SELECT بـ WHERE status = \'FAILED\' AND attempt_time BETWEEN \'22:00\' AND \'05:00\'، فاكتشف حساب خدمة يتعرض لمحاولات تخمين منتظمة كل فجر.',
          takeaway:
            'مهارة كتابة استعلامات SQL دقيقة بتوفر ساعات من البحث اليدوي وتقود مباشرة لسبب الحادثة.',
        },
        terms: [
          {
            term: 'SQL',
            meaning: 'لغة الاستعلام المهيكلة المستخدمة لاستخراج البيانات وتحليلها من قواعد البيانات.',
          },
          {
            term: 'WHERE / AND / OR',
            meaning: 'عبارات تصفية لتحديد الصفوف المطابقة لشروط أمنية محددة.',
          },
          {
            term: 'LIKE Operator',
            meaning: 'عامل بحث عن أنماط نصية جزئية داخل الأعمدة باستخدام الرمز %.',
          },
          {
            term: 'Log Table',
            meaning: 'جدول منظم يخزن أحداث الأمان بأعمدة مثل الوقت والمستخدم والـ IP والحالة.',
          },
        ],
        codeExample: {
          label: 'استعلامات SQL عملية لتحليل جدول محاولات الدخول',
          language: 'sql',
          code: `-- جلب محاولات الدخول الفاشلة من خارج الشبكة الداخلية بعد منتصف الليل
SELECT event_time, username, source_ip, country
FROM auth_logs
WHERE status = 'FAILED'
  AND source_ip NOT LIKE '192.168.%'
  AND event_time >= '2026-12-01 00:00:00'
ORDER BY event_time DESC;`,
          explanation:
            'الاستعلام يستبعد الشبكة المحلية ويعرض فقط المحاولات الخارجية الفاشلة مرتبة من الأحدث للأقدم.',
        },
        practicalTask: {
          title: 'كتابة استعلام لتتبع حساب محدد',
          steps: [
            'على جدول users_logs فيه أعمدة (user_id, action, ip, created_at).',
            'اكتب استعلام SQL يعرض كل الصفوف اللي action فيها DELETE للمستخدم admin_ops.',
            'أضف ORDER BY created_at DESC عشان تشوف أحدث حذف أولًا.',
          ],
          expectedOutcome:
            'هتمتلك مهارة عملية أساسية مطلوبة في اختبارات وتحديات Google Cybersecurity ووظائف SOC.',
        },
        reviewPoints: [
          'تجنب SELECT * على الجداول الضخمة؛ حدد الأعمدة المهمة فقط.',
          'LIKE مع % يساعد في رصد نطاقات IP أو أنماط أسماء حسابات.',
          'الاستعلامات التحليلية تظل للقراءة فقط (Read-Only) دون تعديل السجلات الأصلية.',
        ],
      },
      {
        id: 'm7-l3',
        moduleId: 7,
        order: 3,
        title: 'ربط جداول السجلات باستخدام JOIN وتجميعها بـ GROUP BY',
        englishSubtitle: 'SQL Joins & Aggregations for Anomaly Detection',
        durationMinutes: 14,
        summary:
          'إزاي تدمج جدول الموظفين مع جدول محاولات الدخول عشان تعرف مين الموظف صاحب الـ IP المشبوه وتعد الهجمات لكل عنوان.',
        explanation: [
          'في الواقع البيانات بتبقى مقسّمة في جداول مختلفة: جدول employees (فيه اسم الموظف والقسم والحالة: Active أو Terminated) وجدول auth_logs (فيه user_id وعنوان IP والنتيجة). باستخدام INNER JOIN على عمود مشترك زي user_id نقدر نربط كل محاولة دخول ببيانات الموظف فورًا.',
          'مثال كلاسيكي في الأمن السيبراني: البحث عن محاولة دخول ناجحة لحساب موظف حالته Terminated (ترك العمل!). الربط بـ JOIN يطلع الكارثة دي في سطر واحد.',
          'أما التجميع GROUP BY مع COUNT(*) وHAVING فيكشف الشذوذ الإحصائي: مين الـ IP أو المستخدم اللي عمل أكتر من 20 محاولة فاشلة؟ ده أساس قواعد التنبيه في أنظمة SIEM.',
        ],
        realWorldExample: {
          title: 'اكتشاف حساب موظف سابق ما زال يسجل دخول',
          story:
            'بعد دمج جدول employees مع vpn_logs باستخدام INNER JOIN والفلترة على emp_status = \'terminated\'، اكتشف المحلل دخولًا ناجحًا لحساب موظف استقال منذ شهرين لأن عملية Offboarding ماقفلتش حساب VPN.',
          takeaway:
            'ربط مصادر البيانات بـ JOIN يكشف ثغرات لا تظهر أبدًا عند فحص جدول واحد بمفرده.',
        },
        terms: [
          {
            term: 'INNER JOIN',
            meaning: 'دمج صفوف جدولين بناءً على قيمة عمود مشترك مثل user_id.',
          },
          {
            term: 'GROUP BY',
            meaning: 'تجميع الصفوف المتشابهة لحساب إحصاءات مثل عدد المحاولات لكل IP.',
          },
          {
            term: 'HAVING',
            meaning: 'تصفية نتائج التجميع مثل عرض العناوين التي تجاوزت 20 محاولة فاشلة فقط.',
          },
          {
            term: 'Offboarding',
            meaning: 'إجراءات إلغاء كل صلاحيات وحسابات الموظف فور انتهاء عمله.',
          },
        ],
        codeExample: {
          label: 'رصد حسابات مستقيلين نشطة + اكتشاف Brute Force بـ GROUP BY',
          language: 'sql',
          code: `-- 1. كشف محاولات دخول موظفين سابقين
SELECT e.full_name, e.department, l.source_ip, l.event_time
FROM employees e
INNER JOIN auth_logs l ON e.user_id = l.user_id
WHERE e.status = 'TERMINATED' AND l.result = 'SUCCESS';

-- 2. عد المحاولات الفاشلة لكل IP وإظهار الأعلى من 20 محاولة
SELECT source_ip, COUNT(*) AS failed_count
FROM auth_logs
WHERE result = 'FAILED'
GROUP BY source_ip
HAVING COUNT(*) > 20
ORDER BY failed_count DESC;`,
          explanation:
            'الاستعلام التاني ده حرفيًا نفس منطق قاعدة كشف Brute Force اللي بتتكتب جوه أنظمة SIEM.',
        },
        practicalTask: {
          title: 'تحديد عتبة التنبيه (Threshold) في استعلام التجميع',
          steps: [
            'تخيل إن جدول dns_logs فيه استعلامات الأجهزة لنطاقات خارجية.',
            'اكتب استعلام SQL يعد عدد الاستعلامات لكل device_id ويعرض الأجهزة اللي تجاوزت 500 طلب.',
            'فسّر ليه الرقم العالي مش لوحده دليل اختراق (فكر في False Positive).',
          ],
          expectedOutcome:
            'هتستوعب إزاي محللي الأمان بيحوّلوا البيانات الخام لتنبيهات قابلة للتنفيذ.',
        },
        reviewPoints: [
          'WHERE تصفي الصفوف قبل التجميع، وHAVING تصفي المجموعات بعد GROUP BY.',
          'JOIN يكشف التناقض بين حالة الموظف ونشاط حسابه الفعلي.',
          'استعلامات SQL للتحليل تبقى منفصلة عن كود التطبيق الذي يمنع SQLi بـ Parameterized Queries.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm7-q1',
        question: 'أي Event ID في Windows Security Log يشير إلى مسح سجل الأمان بالكامل (مؤشر خطر شديد)؟',
        options: ['4624', '4625', '1102', '4688'],
        correctIndex: 2,
        explanation: 'الحدث 1102 يوثق مسح Audit Log وغالبًا يلجأ له المهاجم لإخفاء آثاره.',
      },
      {
        id: 'm7-q2',
        question: 'في SQL، أي عبارة تُستخدم لتصفية نتائج التجميع بعد استخدام GROUP BY؟',
        options: ['SELECT', 'HAVING', 'ORDER BY', 'INNER JOIN'],
        correctIndex: 1,
        explanation: 'عبارة HAVING تُستخدم مع الدوال التجميعية مثل COUNT(*) بعد GROUP BY.',
      },
      {
        id: 'm7-q3',
        question: 'لماذا يُعد INNER JOIN بين جدول الموظفين وجدول الدخول أداة مهمة في التدقيق الأمني؟',
        options: [
          'لأنه يشفر كلمات المرور داخل الجدول',
          'لأنه يكتشف حسابات الموظفين السابقين التي ما زالت تسجل دخولًا',
          'لأنه يوقف هجمات ARP Spoofing',
          'لأنه يحذف السجلات القديمة تلقائيًا',
        ],
        correctIndex: 1,
        explanation: 'الربط بين حالة الموظف (Active/Terminated) وسجلات الدخول يكشف أي ثغرات في إجراءات Offboarding.',
      },
    ],
  },
  {
    id: 8,
    slug: 'cryptography-hashing-pki',
    title: 'التشفير الحديث والبنية التحتية للمفاتيح (PKI)',
    englishTitle: 'Cryptography, Hashing, Salting & TLS/PKI',
    category: 'defense',
    difficulty: 'متوسط',
    summary:
      'الفرق العلمي الدقيق بين Encryption وHashing وEncoding، خوارزميات AES/RSA/ECC/Argon2id، وإزاي شهادات TLS وPKI بتأمن الإنترنت كله.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm8-l1',
        moduleId: 8,
        order: 1,
        title: 'الفرق بين Encoding وHashing وEncryption',
        englishSubtitle: 'Encoding vs Hashing vs Symmetric & Asymmetric Encryption',
        durationMinutes: 15,
        summary:
          'أكثر 3 مفاهيم بيتلخبط فيهم المبتدئين: إمتى نستخدم Base64، وإمتى SHA-256 أو Argon2id، وإمتى AES أو RSA.',
        explanation: [
          'أول خطوة صحيحة في التشفير هي التفرقة القاطعة بين تلات عمليات: Encoding (الترميز زي Base64 وURL Encoding — هدفه فقط نقل البيانات بصيغة متوافقة، ومش أمان أبدًا لأن أي حد يفكه بدون مفتاح)، Hashing (التجزئة ذات الاتجاه الواحد زي SHA-256 — تحول البيانات لبصمة ثابتة الطول ومستحيل عكسها، وتُستخدم لسلامة الملفات وتخزين كلمات المرور)، وEncryption (التشفير الثنائي الاتجاه بمفتاح لحماية السرية).',
          'التشفير بينقسم لنوعين: Symmetric (متماثل: نفس المفتاح يشفر ويفك — سريع جدًا ومناسب للبيانات الكبيرة زي AES-256-GCM، لكن مشكلته تبادل المفتاح بأمان)، وAsymmetric (غير متماثل: مفتاح عام Public لتشفير أو التحقق ومفتاح خاص Private للفك أو التوقيع زي RSA وECC — أبطأ لكنه يحل مشكلة تبادل المفاتيح).',
          'عشان نحقق أفضل أداء وأمان، بروتوكول TLS (اللي بيشغل HTTPS) بيجمع الاتنين (Hybrid Cryptography): يستخدم Asymmetric في البداية لتبادل مفتاح جلسة سري بأمان، ثم يكمل نقل البيانات بـ Symmetric السريع (AES أو ChaCha20).',
        ],
        realWorldExample: {
          title: 'خطأ تخزين أسرار التطبيق بـ Base64',
          story:
            'مطور خزّن مفتاح API داخل إعدادات المشروع بصيغة Base64 واعتبره "مشفّر". عند مراجعة الكود، فكّه أي مراجع في ثانية واحدة بأمر echo ... | base64 -d أو عبر CyberChef.',
          takeaway:
            'Base64 ليس تشفيرًا على الإطلاق — الأسرار تُحمى بالتشفير الحقيقي وبمديري الأسرار (Secrets Manager).',
        },
        terms: [
          {
            term: 'Encoding (Base64)',
            meaning: 'تحويل شكل البيانات لنقلها بأمان بين الأنظمة وليس لإخفائها سريًا.',
          },
          {
            term: 'AES-256-GCM',
            meaning: 'خوارزمية تشفير متماثلة حديثة توفر السرية والتحقق من عدم التلاعب معًا.',
          },
          {
            term: 'Asymmetric Encryption',
            meaning: 'تشفير يعتمد على زوج مفاتيح: عام Public وخاص Private مثل RSA وECC.',
          },
          {
            term: 'Hybrid Cryptography',
            meaning: 'الجمع بين سرعة التشفير المتماثل وأمان تبادل المفاتيح غير المتماثل كما في TLS.',
          },
        ],
        codeExample: {
          label: 'مثال عملي يوضح الفرق بين Base64 وSHA-256 في الطرفية',
          language: 'bash',
          code: `# ترميز قابل للعكس فورًا بدون أي مفتاح (ليس أمانًا!)
echo -n "CyberNexus" | base64          # Q3liZXJOZXh1cw==
echo -n "Q3liZXJOZXh1cw==" | base64 -d # CyberNexus

# تجزئة ذات اتجاه واحد (تتغير بالكامل بتغيير حرف واحد)
echo -n "CyberNexus" | sha256sum`,
          explanation:
            'الفرق واضح: Base64 يرجع للنص الأصلي فورًا، بينما SHA-256 يولّد بصمة لا يمكن عكسها.',
        },
        practicalTask: {
          title: 'تطبيق الفرق في أداة CyberChef',
          steps: [
            'افتح رابط CyberChef الرسمي من قسم الأدوات.',
            'جرّب ترميز نص بـ To Base64 وفكّه بـ From Base64.',
            'جرّب SHA2 (256) على نفس النص ثم غيّر حرفًا واحدًا ولاحظ تغيّر البصمة جذريًا (Avalanche Effect).',
          ],
          expectedOutcome:
            'عمرك ما هتخلط تاني بين Encoding وHashing وEncryption في أي شغل أو امتحان.',
        },
        reviewPoints: [
          'Base64 ترميز وليس تشفيرًا.',
          'AES للسرية والسرعة (Bulk Data)، وRSA/ECC لتبادل المفاتيح والتوقيعات.',
          'تجنب الخوارزميات الضعيفة المهملة مثل MD5 وSHA-1 وDES وRC4.',
        ],
      },
      {
        id: 'm8-l2',
        moduleId: 8,
        order: 2,
        title: 'تخزين كلمات المرور بأمان: Salt وArgon2id وbcrypt',
        englishSubtitle: 'Password Hashing, Salting & Rainbow Tables',
        durationMinutes: 14,
        summary:
          'ليه حتى SHA-256 لوحده غير كافي لكلمات المرور، وإزاي Salt وArgon2id بيحموا المستخدمين لو قاعدة البيانات اتسربت.',
        explanation: [
          'من أكبر الكوارث إن تطبيق يخزن كلمات المرور كنص واضح (Plaintext) أو بتشفير قابل للعكس. الصح هو تخزين Hash فقط. لكن المشكلة إن SHA-256 مصمم يكون سريع جدًا، وده بيخلي كروت الشاشة الحديثة (GPUs) تجرب مليارات كلمات المرور في الثانية! كمان لو مستخدمين عندهم نفس الباسورد، هيكون ليهم نفس الـ Hash، والهجوم بـ Rainbow Tables (جداول جاهزة لبصمات الكلمات الشائعة) بيكشفهم فورًا.',
          'الحل المعتمد حاليًا حسب OWASP هو حاجتين: أولًا إضافة Salt (قيمة عشوائية فريدة لكل مستخدم بتضاف قبل عمل الـ Hash فتمنع Rainbow Tables وتخلي نفس الباسورد يطلع ببصمتين مختلفتين تمامًا). ثانيًا استخدام خوارزمية بطيئة ومقاومة للهجوم بالـ GPU اسمها KDF زي Argon2id (الاختيار الأول حديثًا) أو bcrypt أو scrypt.',
          'لما المستخدم يسجل دخول بعدين، السيرفر بياخد الباسورد المدخل + الـ Salt المحفوظ لنفس المستخدم، يحسب الـ Hash بنفس الإعدادات، ويقارن النتيجتين باستخدام مقارنة آمنة (Constant-time comparison).',
        ],
        realWorldExample: {
          title: 'حماية مستخدمين بعد تسريب جدول كلمات مرور',
          story:
            'بعد تسريب قاعدة بيانات تطبيق، المهاجم حاول كسر بصمات المستخدمين. التطبيق اللي كان بيستخدم MD5 بدون Salt انكسرت معظم باسورداته في دقائق، بينما تطبيق آخر استخدم Argon2id مع Salt عشوائي بطّأ الهجوم بآلاف المرات ووفّر وقتًا لإجبار إعادة تعيين كلمات المرور.',
          takeaway:
            'تخزين كلمات المرور بشكل صحيح هو خط الدفاع الأخير لما يفشل كل شيء قبله.',
        },
        terms: [
          {
            term: 'Salt',
            meaning: 'قيمة عشوائية فريدة تُضاف لكل كلمة مرور قبل تجزئتها لمنع تشابه البصمات وهجمات Rainbow Tables.',
          },
          {
            term: 'Rainbow Table',
            meaning: 'جدول مسبق الحساب يربط كلمات المرور الشائعة ببصماتها لكسر الـ Hashes بسرعة.',
          },
          {
            term: 'Argon2id',
            meaning: 'خوارزمية حديثة وموصى بها من OWASP لتجزئة كلمات المرور ومقاومة هجمات GPU/ASIC.',
          },
          {
            term: 'bcrypt',
            meaning: 'خوارزمية تجزئة بطيئة ومشهورة تضيف Salt تلقائيًا وتتيح زيادة معامل التكلفة.',
          },
        ],
        practicalTask: {
          title: 'مقارنة سرعة Hashing العادي مقابل Argon2id/bcrypt',
          steps: [
            'فسّر في 3 سطور ليه خوارزمية زي SHA-256 ممتازة لفحص ملف 5GB لكنها ضعيفة لتخزين كلمات مرور.',
            'وضح دور الـ Salt في إفشال Rainbow Tables حتى لو اتنين مستخدمين اختاروا نفس كلمة المرور.',
          ],
          expectedOutcome:
            'هتعرف تجاوب على أهم سؤال كلاسيكي في أمان التطبيقات وSecurity+.',
        },
        reviewPoints: [
          'لكلمات المرور استخدم Argon2id أو bcrypt أو scrypt — ولا تستخدم MD5 أو SHA-1 أو SHA-256 خام.',
          'الـ Salt لازم يكون فريدًا وعشوائيًا لكل حساب ولا يُشترط إبقاؤه سريًا.',
          'لسلامة الملفات (Integrity) استخدم SHA-256 أو SHA-512.',
        ],
      },
      {
        id: 'm8-l3',
        moduleId: 8,
        order: 3,
        title: 'التوقيع الرقمي وشهادات PKI وبروتوكول TLS 1.3',
        englishSubtitle: 'Digital Signatures, Certificate Authorities & TLS 1.3',
        durationMinutes: 15,
        summary:
          'إزاي المتصفح بيتأكد إن موقع البنك حقيقي مش مزور، وإزاي سلسلة الثقة (Certificate Authority) بتشتغل.',
        explanation: [
          'التوقيع الرقمي (Digital Signature) عكس التشفير في ترتيب المفاتيح: المُرسِل بيعمل Hash للرسالة ويشفّره بمفتاحه الخاص (Private Key)، وأي شخص معاه المفتاح العام (Public Key) يقدر يتحقق من التوقيع. النتيجة هي إثبات حاجتين: Integrity (الرسالة متغيرتش) وNon-repudiation (صاحب المفتاح الخاص هو اللي وقّعها).',
          'لكن إزاي أضمن إن المفتاح العام فعلاً بتاع البنك مش بتاع مهاجم؟ هنا بييجي دور PKI (Public Key Infrastructure). جهة موثوقة عالميًا اسمها CA (Certificate Authority) بتصدر شهادة رقمية (X.509 Certificate) بتربط اسم النطاق بالمفتاح العام وبتوقع عليها. المتصفح ونظام التشغيل فيهم قائمة جاهزة بـ Root CAs الموثوقة، فلما تفتح أي موقع HTTPS المتصفح بيتحقق من سلسلة الثقة وتاريخ الصلاحية واسم النطاق وإلغاء الشهادة (CRL / OCSP).',
          'بروتوكول TLS 1.3 أحدث معيار لتأمين الويب: لغى الخوارزميات القديمة الضعيفة، سرّع المصافحة (Handshake)، وضمن ميزة Perfect Forward Secrecy (لو مفتاح السيرفر الخاص اتسرب في المستقبل، محدش يقدر يفك تشفير محادثات اتسجلت زمان).',
        ],
        realWorldExample: {
          title: 'تحذير المتصفح عند هجوم انتحال شهادة',
          story:
            'على شبكة Wi-Fi عامة، مهاجم حاول يعترض اتصال HTTPS لموقع بنك باستخدام شهادة مزورة وقّعها لنفسه (Self-Signed). المتصفح رفض الشهادة لأنها مش صادرة من Root CA موثوقة وعرض تحذير أحمر أوقف الاتصال.',
          takeaway:
            'تجاهل تحذيرات شهادة المتصفح (Proceed anyway) يعرضك مباشرة لهجمات On-Path/MITM.',
        },
        terms: [
          {
            term: 'Digital Signature',
            meaning: 'آلية تعتمد على المفتاح الخاص لإثبات سلامة الرسالة وهوية مُرسلها (Non-repudiation).',
          },
          {
            term: 'CA (Certificate Authority)',
            meaning: 'جهة موثوقة تصدر وتوقع الشهادات الرقمية لإثبات ملكية المفتاح العام للنطاق.',
          },
          {
            term: 'PKI',
            meaning: 'البنية التحتية الكاملة لإصدار وتوزيع والتحقق من وإلغاء الشهادات الرقمية.',
          },
          {
            term: 'Perfect Forward Secrecy',
            meaning: 'خاصية في TLS تمنع فك تسجيلات الجلسات القديمة حتى لو تسرب المفتاح الخاص للخادم لاحقًا.',
          },
        ],
        codeExample: {
          label: 'فحص شهادة TLS الحقيقية لأي موقع مصرح لك بفحصه باستخدام openssl',
          language: 'bash',
          code: `openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates`,
          explanation:
            'الأمر ده بيعرض صاحب الشهادة (Subject)، الجهة الموثوقة المُصدِرة (Issuer)، وتاريخ بداية وانتهاء الصلاحية.',
        },
        practicalTask: {
          title: 'فحص شهادة HTTPS في المتصفح',
          steps: [
            'افتح أي موقع رسمي (مثل nist.gov أو owasp.org).',
            'اضغط على أيقونة الإعدادات/القفل جنب العنوان وافتح تفاصيل الشهادة (Connection is secure → Certificate).',
            'سجّل اسم الجهة المصدِرة (Issuer) وتاريخ الانتهاء وبروتوكول TLS المستخدم.',
          ],
          expectedOutcome:
            'هتفهم عمليًا سلسلة الثقة اللي بتحمي كل معاملاتك على الإنترنت.',
        },
        reviewPoints: [
          'التوقيع الرقمي يوقع بـ Private Key ويُتحقق منه بـ Public Key.',
          'OCSP/CRL آليتان للتحقق مما إذا كانت شهادة رقمية أُلغيت قبل موعد انتهائها.',
          'تجنب استخدام SSL أو TLS 1.0/1.1؛ اعتمد TLS 1.2 أو TLS 1.3 فقط.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm8-q1',
        question: 'أي من الخيارات التالية يُعد مجرد ترميز Encoding وليس تشفيرًا يحمي السرية؟',
        options: ['AES-256-GCM', 'ChaCha20', 'Base64', 'RSA-2048'],
        correctIndex: 2,
        explanation: 'Base64 طريقة ترميز لتنسيق البيانات ويمكن لأي شخص عكسها فورًا بدون مفتاح.',
      },
      {
        id: 'm8-q2',
        question: 'ما هي الخوارزمية الأنسب والأكثر توصية من OWASP لتخزين كلمات مرور المستخدمين؟',
        options: ['MD5', 'SHA-1', 'Argon2id (مع Salt عشوائي فريد)', 'Base64'],
        correctIndex: 2,
        explanation: 'Argon2id مصممة لتكون بطيئة ومكلفة في الذاكرة لمقاومة هجمات كروت الشاشة وجداول Rainbow Tables.',
      },
      {
        id: 'm8-q3',
        question: 'بأي مفتاح يقوم المُرسِل بإنشاء التوقيع الرقمي Digital Signature؟',
        options: [
          'المفتاح العام للمُرسِل',
          'المفتاح الخاص للمُرسِل',
          'المفتاح العام للمستلم فقط',
          'لا يحتاج التوقيع الرقمي لأي مفتاح',
        ],
        correctIndex: 1,
        explanation: 'التوقيع يتم بالمفتاح الخاص للمُرسِل ليُثبت أنه الوحيد القادر على إنتاجه، ويُتحقق منه بالمفتاح العام.',
      },
    ],
  },
  {
    id: 9,
    slug: 'web-app-security-owasp-2025',
    title: 'أمان تطبيقات الويب (OWASP Top 10:2025)',
    englishTitle: 'Web App Security & OWASP Top 10:2025',
    category: 'web',
    difficulty: 'متقدم',
    isNew: true,
    coverImage: '/src/assets/images/track_web_security_1797962412156.jpg',
    summary:
      'المنهج الرسمي المحدّث طبقًا لـ OWASP Top 10:2025: دورة طلب HTTP والـ Headers، ثغرة A01 (Access Control & SSRF)، A02/A03 (الإعدادات وسلسلة الإمداد)، A05 (Injection: SQLi/XSS)، وبقية الثغرات العشر مع Burp Suite.',
    estimatedHours: 5,
    lessons: [
      {
        id: 'm9-l1',
        moduleId: 9,
        order: 1,
        title: 'بنية HTTP، الجلسات Cookies، ورؤوس الأمان Security Headers',
        englishSubtitle: 'HTTP Anatomy, Session Cookies & Security Headers',
        durationMinutes: 15,
        summary:
          'إزاي المتصفح بيكلم السيرفر، إزاي الجلسة (Session) بتتحفظ بأمان في Cookies، وإيه أهم رؤوس الأمان.',
        explanation: [
          'تطبيقات الويب بتشتغل عبر بروتوكول HTTP (طلب Request من المتصفح ورد Response من السيرفر). الطلب بيتكون من Method (GET/POST/PUT/DELETE)، المسار Path، الرؤوس Headers (زي Host وCookie وAuthorization)، وجسم Body. السيرفر بيرجع Status Code زي 200 OK، 302 Redirect، 401 Unauthorized، 403 Forbidden، أو 500 Server Error.',
          'بروتوكول HTTP عديم الحالة (Stateless)، فالسيرفر بيميز المستخدم بعد تسجيل الدخول عبر Session Cookie أو JWT Token. لتأمين الـ Cookie لازم تتظبط 3 خصائص: HttpOnly (يمنع JavaScript من قراءة الكوكي فيقلل أثر XSS)، Secure (تُرسل عبر HTTPS فقط)، وSameSite=Lax أو Strict (يقلل خطر هجمات CSRF).',
          'بجانب ذلك بنضيف رؤوس أمان HTTP مهمة في رد السيرفر: Content-Security-Policy (CSP لمنع تشغيل سكربتات خبيثة)، Strict-Transport-Security (HSTS لإجبار HTTPS)، وX-Content-Type-Options: nosniff.',
        ],
        realWorldExample: {
          title: 'سرقة جلسة مستخدم بسبب غياب HttpOnly',
          story:
            'موقع ترك Session Cookie بدون علم HttpOnly، فمهاجم نجح في حقن سطر JavaScript بسيط (XSS) يقرأ document.cookie ويبعتها لسيرفره. المهاجم قدر يدخل حساب الضحية فورًا بدون ما يعرف كلمة المرور.',
          takeaway:
            'ضبط HttpOnly + Secure + SameSite على Session Cookies إجراء دفاعي أساسي في كل تطبيق ويب.',
        },
        terms: [
          {
            term: 'HttpOnly / Secure / SameSite',
            meaning: 'خصائص أمان لملف Cookie تحمي من سرقتها بـ JavaScript والنقل غير المشفر وهجمات CSRF.',
          },
          {
            term: 'CSP',
            meaning: 'Content Security Policy: رأس HTTP يحدد المصادر المسموح بتحميل وتشغيل السكربتات منها.',
          },
          {
            term: 'HSTS',
            meaning: 'إلزام المتصفح بالاتصال بالموقع عبر HTTPS فقط لمنع هجمات خفض التشفير.',
          },
          {
            term: 'HTTP Proxy (Burp Suite)',
            meaning: 'وسيط يعترض طلبات وردود HTTP بين المتصفح والخادم لفحصها أثناء الاختبار المصرح به.',
          },
        ],
        codeExample: {
          label: 'مثال رد HTTP محمي برؤوس أمان حديثة وCookie آمنة',
          language: 'http',
          code: `HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Set-Cookie: sid=8f92a7...; Path=/; HttpOnly; Secure; SameSite=Lax`,
          explanation:
            'هذه الرؤوس مجتمعة تغلق مسارات شائعة لسرقة الجلسات وهجمات Clickjacking وXSS وDowngrade.',
        },
        practicalTask: {
          title: 'فحص رؤوس أمان موقعك في أدوات المطور DevTools',
          steps: [
            'افتح أي موقع رسمي في المتصفح واضغط F12 ثم تبويب Network.',
            'حدّث الصفحة واضغط على أول طلب للوثيقة (Document).',
            'تحت Response Headers ابحث عن Strict-Transport-Security وContent-Security-Policy.',
          ],
          expectedOutcome:
            'هتتعود تقرأ طلبات وردود HTTP زي مهندسي أمان الويب.',
        },
        reviewPoints: [
          '401 تعني غير مصدق (Unauthenticated)، أما 403 تعني مصدق لكن ممنوع الصلاحية (Forbidden).',
          'HttpOnly تحمي الكوكي من document.cookie؛ لكنها لا تمنع تنفيذ XSS بالكامل.',
          'أداة Burp Suite Community مع مختبرات PortSwigger المجانية هي المعيار العملي هنا.',
        ],
      },
      {
        id: 'm9-l2',
        moduleId: 9,
        order: 2,
        title: 'A01:2025 كسر التحكم بالوصول (IDOR / SSRF) وA02 / A03',
        englishSubtitle: 'OWASP A01 Broken Access Control & SSRF, A02 Misconfig, A03 Supply Chain',
        durationMinutes: 16,
        summary:
          'أخطر 3 بنود في صدارة قائمة OWASP Top 10:2025: إزاي تغيير رقم في رابط بيكشف بيانات غيرك (IDOR)، هجوم SSRF، أخطاء الإعدادات، وسلسلة الإمداد.',
        explanation: [
          'على رأس القائمة العالمية في OWASP Top 10:2025 بييجي A01: Broken Access Control واللي اتضم ليه SSRF (Server-Side Request Forgery). أشهر مثال لـ A01 هو ثغرة IDOR: لو رابط الفاتورة بتاعك /api/invoice?id=1042، والسيرفر ما بيتأكدش إن الفاتورة رقم 1042 ملكك إنت قبل ما يرجعها، فتغيير الرقم لـ 1043 بيكشف فاتورة عميل تاني! أما SSRF فيحصل لما السيرفر يقبل رابط URL من المستخدم ويجلبه بنفسه، فيقدر المهاجم يجبر السيرفر يقرأ خدمات داخلية أو بيانات Metadata للسحابة.',
          'في المرتبة التانية صعدت A02:2025 Security Misconfiguration (كانت الخامسة في 2021): زي ترك لوحات إدارة ببيانات افتراضية، تفعيل رسائل أخطاء تفصيلية (Stack Traces) تكشف بنية السيرفر، أو فتح CORS لأي موقع (*).',
          'وفي المرتبة التالتة توسعت A03:2025 Software Supply Chain Failures: مش بس مكتبات قديمة فيها ثغرات، لكن كمان اختراق مستودعات حزم، تلاعب بخطوط CI/CD، أو غياب التحقق من سلامة الاعتماديات (SBOM والتحديث الدوري).',
        ],
        realWorldExample: {
          title: 'كشف بيانات مرضى بسبب ثغرة IDOR + نقص فحص الصلاحية',
          story:
            'بوابة نتائج معامل كانت تتأكد إن المريض مسجل دخول (Authentication) فقط، لكنها نسيت تتأكد على السيرفر إن report_id المطلوب يخص نفس user_id الموجود في الجلسة (Authorization). أي مستخدم مسجل قدر يستعرض تقارير الآخرين بتغيير الرقم.',
          takeaway:
            'لا تثق أبدًا بالمعرّفات اللي جاية من العميل؛ تحقق من ملكية المورد في السيرفر في كل طلب.',
        },
        terms: [
          {
            term: 'IDOR',
            meaning: 'مرجع كائن غير آمن: الوصول لبيانات مستخدم آخر بتغيير معرّف مثل ID في الطلب دون فحص ملكية.',
          },
          {
            term: 'SSRF',
            meaning: 'تزوير طلب من جهة الخادم: إجبار السيرفر على الاتصال بعناوين داخلية غير مكشوفة للعامة.',
          },
          {
            term: 'A02 Misconfiguration',
            meaning: 'إعدادات أمنية خاطئة مثل الحسابات الافتراضية أو CORS المفتوح أو كشف Stack Trace.',
          },
          {
            term: 'SBOM',
            meaning: 'قائمة مفصلة بجميع المكتبات والمكونات البرمجية داخل التطبيق لإدارة مخاطر سلسلة الإمداد.',
          },
        ],
        practicalTask: {
          title: 'مراجعة كود فحص ملكية مورد (Server-Side Check)',
          steps: [
            'قارن بين: SELECT * FROM invoices WHERE id = ? (خطر IDOR).',
            'وبين: SELECT * FROM invoices WHERE id = ? AND owner_id = session.user_id (آمن).',
            'اكتب شرط حماية واحد ضد SSRF (مثل Allowlist للنطاقات المسموحة ومنع العناوين الداخلية 169.254.169.254).',
          ],
          expectedOutcome:
            'هتمسك أخطر فئة ثغرات في الويب من مجرد قراءة منطق الطلب في السيرفر.',
        },
        reviewPoints: [
          'OWASP Top 10:2025 وضعت SSRF داخل A01: Broken Access Control.',
          'الفحص في الواجهة الأمامية (إخفاء زر) ليس أمانًا؛ الصلاحيات تُفحص في Backend دائمًا.',
          'استخدم npm audit / pip-audit وDependabot لتقليل مخاطر A03 Supply Chain.',
        ],
      },
      {
        id: 'm9-l3',
        moduleId: 9,
        order: 3,
        title: 'A05:2025 هجمات الحقن (SQLi وXSS وCommand Injection)',
        englishSubtitle: 'OWASP A05 Injection: SQLi, XSS & Command Injection',
        durationMinutes: 16,
        summary:
          'ليه دمج مدخلات المستخدم جوه الأوامر مباشرة بيسبب كارثة، وإزاي Parameterized Queries وOutput Encoding بيوقفوا الحقن نهائيًا.',
        explanation: [
          'كل هجمات الحقن (A05:2025 Injection) ليها نفس السبب الجذري: إن التطبيق يخلط البيانات (Data) القادمة من المستخدم مع الكود أو الأمر (Code/Command) اللي بيتنفذ. لما السيرفر يبني استعلام SQL بدمج النصوص، المهاجم يكتب مدخل يغير معنى الاستعلام نفسه (SQL Injection) فيتجاوز تسجيل الدخول أو يسحب قاعدة البيانات.',
          'نفس الفكرة بتحصل في المتصفح وتُسمى XSS (Cross-Site Scripting): لو الموقع عرض تعليق أو اسم مستخدم مباشرة كـ HTML بدون تعقيم/ترميز، كود JavaScript الخبيث بيتنفذ داخل متصفح الضحية (Stored XSS المحفوظ في قاعدة البيانات هو الأخطر، وReflected XSS اللي جاي في رابط). وفي السيرفر بتحصل Command Injection لما يتمرر مدخل مستخدم مباشرة لسطر الأوامر.',
          'الحل الجذري لـ SQLi مش منع كلمات زي OR أو SELECT؛ الحل الصحيح هو Parameterized Queries (Prepared Statements) اللي بتفصل الأمر عن البيانات نهائيًا. ولـ XSS الحل هو Contextual Output Encoding مع CSP. ولـ Command Injection تجنب استدعاء Shell مباشرة واستخدم معاملات آمنة.',
        ],
        realWorldExample: {
          title: 'كود استعلام SQL مصاب مقابل كود محمي',
          story:
            'صفحة بحث عن منتجات استعملت string concatenation لبناء استعلام SQL. أي مهاجم دخل قيمة غيرت شرط WHERE وسحب أسماء الجداول وبيانات الحسابات. التحويل لـ Prepared Statements قفل الثغرة 100% من غير ما يكسر البحث.',
          takeaway:
            'افصل دائمًا بين هيكل الأمر (Code) ومدخلات المستخدم (Data).',
        },
        terms: [
          {
            term: 'SQL Injection',
            meaning: 'حقن استعلامات قاعدة البيانات عبر مدخلات غير معالجة لقراءة أو تعديل البيانات.',
          },
          {
            term: 'XSS',
            meaning: 'Cross-Site Scripting: تنفيذ JavaScript خبيث في متصفح الضحية عبر بيانات غير مرمّزة.',
          },
          {
            term: 'Prepared Statements',
            meaning: 'استعلامات SQL مع معاملات (Placeholders) تفصل الكود عن البيانات وتمنع الحقن جذريًا.',
          },
          {
            term: 'Output Encoding',
            meaning: 'تحويل المحارف الخاصة مثل < و> لصيغة نصية آمنة قبل عرضها في المتصفح.',
          },
        ],
        codeExample: {
          label: 'مقارنة كود Python: استعلام SQL مصاب مقابل Parameterized Query آمن',
          language: 'python',
          code: `# ❌ غير آمن: دمج نص المستخدم مباشرة داخل الأمر
query = f"SELECT id, role FROM users WHERE email = '{user_email}'"
cursor.execute(query)

# ✅ آمن: Parameterized Query (يفصل الكود عن البيانات)
cursor.execute(
    "SELECT id, role FROM users WHERE email = %s",
    (user_email,),
)`,
          explanation:
            'في النسخة الآمنة، قاعدة البيانات بتعامل user_email كنص بحت حتى لو احتوى على علامات تنصيص أو أوامر SQL.',
        },
        practicalTask: {
          title: 'تدريب نظري وآمن على إصلاح XSS',
          steps: [
            'تخيل صفحة بتعرض تعليق مستخدم في المتصفح.',
            'وضح الفرق بين استخدام innerHTML (خطر XSS) واستخدام textContent (آمن لأنه يعامله كنص).',
            'اربط الفكرة بالحل على مستوى React (الترميز التلقائي وخطر dangerouslySetInnerHTML).',
          ],
          expectedOutcome:
            'هتعرف تكتشف وتصلح أخطر ثغرتين في تطبيقات الويب من الكود مباشرة.',
        },
        reviewPoints: [
          'Parameterized Queries هي الدفاع الأول والأساسي ضد SQL Injection.',
          'تجنب innerHTML وdangerouslySetInnerHTML مع بيانات المستخدم غير الموثوقة.',
          'الفلاتر القائمة على Blocklist (منع كلمات) يسهل الالتفاف عليها.',
        ],
      },
      {
        id: 'm9-l4',
        moduleId: 9,
        order: 4,
        title: 'بقية بنود OWASP 2025: A04/A06/A07/A08/A09/A10 وSAST/DAST',
        englishSubtitle: 'Auth, Integrity, Logging, Exception Handling & AppSec Testing',
        durationMinutes: 15,
        summary:
          'تغطية كاملة لباقي قائمة OWASP Top 10:2025 بما في ذلك الفئة الجديدة A10 (Mishandling of Exceptional Conditions)، وأدوات SAST وDAST.',
        explanation: [
          'لاستكمال الصورة الشاملة في OWASP Top 10:2025: A04 Cryptographic Failures (استخدام تشفير ضعيف أو نقل بيانات بدون TLS أو تخزين مفاتيح في الكود)، A06 Insecure Design (خلل في التصميم نفسه قبل البرمجة زي عدم وجود Rate Limit أو عدم عمل Threat Modeling)، وA07 Authentication Failures (جلسات لا تنتهي، غياب MFA، أو كلمات مرور ضعيفة).',
          'أما التلات بنود الأخيرة فهي: A08 Software or Data Integrity Failures (قبول تحديثات أو ملفات Serialize/Deserialize بدون توقيع رقمي)، A09 Security Logging and Alerting Failures (غياب تسجيل محاولات الدخول الفاشلة أو أخطاء الصلاحيات وبالتالي استحالة كشف الاختراق)، والفئة الجديدة المضافة في نسخة 2025: A10 Mishandling of Exceptional Conditions (التعامل السيئ مع الأخطاء الاستثنائية اللي بيخلي التطبيق ينهار أو يسرب معلومات حساسة أو يقع في Fail-Open!).',
          'في بيئات التطوير المحترفة بنجمع بين SAST (Static Application Security Testing: فحص الكود المصدري بدون تشغيله لاصطياد أنماط الحقن والأسرار مبكرًا) وDAST (Dynamic Application Security Testing: فحص التطبيق وهو شغال من الخارج لمحاكاة مهاجم حقيقي).',
        ],
        realWorldExample: {
          title: 'ثغرة Fail-Open في فحص الصلاحيات (A10:2025)',
          story:
            'عند فشل الاتصال بخدمة التحقق من الصلاحيات نتيجة خطأ مؤقت، كان كود التطبيق جوه catch يرجع return true ("اسمح مؤقتًا حتى لا تتوقف الشاشة"). أي ضغط على الخدمة سمح للمستخدمين بالوصول لبيانات إدارية بدون صلاحية.',
          takeaway:
            'القاعدة الأمنية الصارمة هي Fail-Closed (عند حدوث استثناء أو خطأ، امنع الوصول وسجّل الحدث بأمان).',
        },
        terms: [
          {
            term: 'A10:2025 Exceptional Conditions',
            meaning: 'إساءة معالجة الأخطاء والاستثناءات البرمجية مما يؤدي لتسريب بيانات أو تجاوز حماية (Fail-Open).',
          },
          {
            term: 'Fail-Closed vs Fail-Open',
            meaning: 'Fail-Closed يمنع الوصول عند وقوع خطأ (آمن)، بينما Fail-Open يسمح بالوصول (خطر).',
          },
          {
            term: 'SAST',
            meaning: 'تحليل أمان ثابت للكود المصدري أثناء التطوير (White-box).',
          },
          {
            term: 'DAST',
            meaning: 'اختبار أمان ديناميكي للتطبيق أثناء تشغيله لاكتشاف ثغرات الإعداد والتفاعل (Black-box).',
          },
        ],
        practicalTask: {
          title: 'مراجعة قائمة OWASP Top 10:2025 كاملة بالترتيب',
          steps: [
            'اكتب قائمة البنود العشرة من A01 إلى A10 لسنة 2025 في ورقة أو ملاحظاتك.',
            'امسك كل بند واكتب جنبه جملة واحدة تشرح كيف يُكتشف أو يُمنع.',
            'حدد أنهي ثغرات يمسكها SAST أسهل وأنهي يمسكها DAST أسهل.',
          ],
          expectedOutcome:
            'هتكون ملم بالقائمة الرسمية الأحدث في العالم (2025) مش قوائم قديمة منسوخة.',
        },
        reviewPoints: [
          'تمت إضافة A10:2025 Mishandling of Exceptional Conditions وتصعيد A02 وA03 في إصدار 2025.',
          'التعامل مع الاستثناءات يجب أن يكون Fail-Closed دون عرض Stack Trace للمستخدم.',
          'SAST مبكر في مرحلة الكود، وDAST بعد النشر في بيئة الاختبار.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm9-q1',
        question: 'أي فئة تتصدر قائمة OWASP Top 10:2025 (وتشمل حاليًا ثغرة SSRF أيضًا)؟',
        options: [
          'A01: Broken Access Control',
          'A05: Injection',
          'A09: Security Logging and Alerting Failures',
          'A10: Mishandling of Exceptional Conditions',
        ],
        correctIndex: 0,
        explanation: 'في OWASP Top 10:2025 تحتل Broken Access Control المركز الأول وتضم معها SSRF.',
      },
      {
        id: 'm9-q2',
        question: 'ما هو الحل الجذري والصحيح لمنع ثغرة SQL Injection داخل الكود؟',
        options: [
          'إخفاء حقل البحث في CSS',
          'استخدام Parameterized Queries / Prepared Statements',
          'ترميز الرابط بـ Base64',
          'عرض رسالة الخطأ كاملة للمستخدم',
        ],
        correctIndex: 1,
        explanation: 'Prepared Statements تفصل بنية الاستعلام عن بيانات المستخدم نهائيًا وتمنع تفسير المدخلات كأوامر.',
      },
      {
        id: 'm9-q3',
        question: 'ما هي الفئة الجديدة المضافة رسميًا في OWASP Top 10:2025؟',
        options: [
          'A10: Mishandling of Exceptional Conditions',
          'A10: Buffer Overflow',
          'A10: Weak Wi-Fi Encryption',
          'A10: Lack of Antivirus',
        ],
        correctIndex: 0,
        explanation: 'أضافت نسخة 2025 الفئة A10 لمعالجة أخطاء إدارة الاستثناءات وسلوك Fail-Open وتسريب المعلومات.',
      },
    ],
  },
  {
    id: 10,
    slug: 'cloud-security-containers-devsecops',
    title: 'أمان الحوسبة السحابية والحاويات (Cloud & DevSecOps)',
    englishTitle: 'Cloud Security, Docker & DevSecOps',
    category: 'defense',
    difficulty: 'متوسط',
    summary:
      'من أساسيات roadmap.sh وSecurity+ Domain 3: نموذج المسؤولية المشتركة، تأمين Storage Buckets وCloud IAM، مبادئ تأمين Docker، وحماية خطوط CI/CD والأسرار.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm10-l1',
        moduleId: 10,
        order: 1,
        title: 'نموذج المسؤولية المشتركة وأخطاء Cloud IAM والتخزين',
        englishSubtitle: 'Shared Responsibility, Cloud IAM & Public Buckets',
        durationMinutes: 15,
        summary:
          'مين مسؤول عن تأمين إيه في AWS/Azure/GCP؟ وإزاي تتفادى أشهر سبب تسريبات سحابية في العالم.',
        explanation: [
          'أول مفهوم في أمان السحابة هو Shared Responsibility Model: مزود السحابة (AWS أو Azure أو GCP) مسؤول عن أمان "السحابة نفسها" (Security OF the Cloud: المباني، السيرفرات المادية، الشبكة التحتية). أما العميل فهو دايمًا مسؤول عن أمان "ما داخل السحابة" (Security IN the Cloud: بياناتك، صلاحيات المستخدمين IAM، تشفير التخزين، وإعدادات Firewall/Security Groups). في IaaS إنت بتدير النظام والتطبيق، وفي PaaS بتدير التطبيق والبيانات، وفي SaaS بتدير الحسابات والصلاحيات والبيانات.',
          'أكبر سببين لتسريبات السحابة هما: أولًا Public Storage Buckets (زي ترك S3 Bucket أو Blob Storage متاح للعامة للقراءة أو الكتابة)، ثانيًا Over-permissive Cloud IAM (منح صلاحية AdministratorAccess أو * لخدمة صغيرة بدل سياسة Least Privilege محددة).',
          'عشان كده كل بيئة سحابية لازم تفعّل: Block Public Access على مستوى الحساب، MFA على الحساب الجذري (Root Account) ومنع استخدامه في الشغل اليومي، وتفعيل Audit Logs (زي CloudTrail في AWS) لمراقبة كل عملية API.',
        ],
        realWorldExample: {
          title: 'سرقة مفاتيح سحابة من ملف إعدادات مكشوف',
          story:
            'مطور رفع Access Key بصلاحية كاملة على مستودع Git عام. خلال أقل من 5 دقائق رصدته روبوتات آلية، فأنشأت عشرات السيرفرات لاستغلال الموارد بتكلفة ضخمة وبدأت تستعرض ملفات التخزين.',
          takeaway:
            'ممنوع رفع أي Cloud Keys على Git؛ استخدم IAM Roles المؤقتة + Secret Scanning في المستودع.',
        },
        terms: [
          {
            term: 'Shared Responsibility Model',
            meaning: 'توزيع مهام الأمان بين مزود السحابة (البنية التحتية) والعميل (البيانات والصلاحيات والإعدادات).',
          },
          {
            term: 'IaaS / PaaS / SaaS',
            meaning: 'نماذج خدمات السحابة التي يقل فيها تحكم العميل بنظام التشغيل تدريجيًا وتبقى البيانات مسؤوليته دائمًا.',
          },
          {
            term: 'Cloud IAM',
            meaning: 'نظام إدارة هويات وصلاحيات الخدمات والمستخدمين داخل السحابة بصيغ JSON/Policies.',
          },
          {
            term: 'Public Bucket Exposure',
            meaning: 'خطأ إعداد يجعل ملفات التخزين السحابي متاحة للقراءة أو التحميل لكل مستخدمي الإنترنت.',
          },
        ],
        codeExample: {
          label: 'مثال سياسة IAM آمنة بصلاحية Least Privilege (قراءة لمجلد واحد فقط)',
          language: 'json',
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::company-reports-prod/public-summary/*"
    }
  ]
}`,
          explanation:
            'بدل Action: "*" وResource: "*"، السياسة بتسمح بالقراءة فقط (GetObject) لمسار واحد محدد.',
        },
        practicalTask: {
          title: 'تدقيق قائمة مسؤوليات بين العميل ومزود السحابة',
          steps: [
            'ارسم 3 أعمدة: IaaS، PaaS، SaaS.',
            'وزع المهام التالية (من المسؤول؟): تبريد الداتا سنتر، تحديث Linux، صلاحيات IAM، بيانات العملاء.',
          ],
          expectedOutcome:
            'هتتجنب أخطر افتراض خاطئ إن "طالما حطيت بياناتي على السحابة فالشركة بتأمنها كلها".',
        },
        reviewPoints: [
          'أنت دائمًا مسؤول عن بياناتك وهويات المستخدمين حتى في SaaS.',
          'فعّل Block Public Access وCloudTrail/Activity Logs في أي حساب سحابي.',
          'استبدل مفاتيح الوصول الطويلة بـ IAM Roles وCredentials مؤقتة.',
        ],
      },
      {
        id: 'm10-l2',
        moduleId: 10,
        order: 2,
        title: 'أساسيات أمان الحاويات Docker وKubernetes',
        englishSubtitle: 'Container Hardening & Dockerfile Security',
        durationMinutes: 14,
        summary:
          'ليه Docker مختلف عن Virtual Machine، وإزاي تحمي صور الحاويات (Images) ومتشغلهاش كـ root.',
        explanation: [
          'الآلة الوهمية (VM) ليها نواة نظام تشغيل كاملة ومعزولة، أما الحاوية (Container) زي Docker فبتشارك نواة نظام المضيف (Host Kernel) وده بيخليها سريعة وخفيفة، لكنه بيخلي عزلها أضعف لو حصل اختراق داخلها مع صلاحيات مرتفعة (Container Escape).',
          'قواعد تأمين Dockerfile الأساسية: أولًا استخدم صور أساس رسمية وصغيرة (Minimal / Alpine / Distroless) عشان تقلل عدد المكتبات والثغرات. ثانيًا أنشئ مستخدم غير root (USER appuser) يشغل التطبيق جوه الحاوية. ثالثًا متنسخش ملفات .env أو مفاتيح سرية جوه الصورة. رابعًا امنع تشغيل الحاوية بخيار --privileged إلا في حالات نادرة جدًا ومراقبة.',
          'قبل نشر أي Image للإنتاج، بنفحصها بأداة Container Vulnerability Scanner (زي Trivy) للتأكد من عدم وجود ثغرات CVE خطيرة معروفة في الحزم.',
        ],
        realWorldExample: {
          title: 'هروب من حاوية بسبب خيار --privileged وربط docker.sock',
          story:
            'تطبيق ويب اتشغل داخل حاوية Docker بحساب root ومع ربط ملف /var/run/docker.sock. لما المهاجم استغل ثغرة Command Injection في التطبيق، قدر يتحكم في محرك Docker نفسه ويسيطر على السيرفر المضيف بالكامل.',
          takeaway:
            'تشغيل الحاوية بـ non-root user وعدم ربط docker.sock داخل تطبيقات عامة يمنع Container Escape.',
        },
        terms: [
          {
            term: 'Container Escape',
            meaning: 'خروج مهاجم من داخل حاوية مخترقة للسيطرة على نظام التشغيل المضيف.',
          },
          {
            term: 'Minimal Base Image',
            meaning: 'صورة حاوية خفيفة تحتوي فقط على ما يحتاجه التطبيق لتقليل سطح الهجوم.',
          },
          {
            term: 'Trivy',
            meaning: 'أداة مفتوحة المصدر لفحص صور الحاويات والمكتبات بحثًا عن ثغرات معروفة.',
          },
          {
            term: 'Dockerfile Hardening',
            meaning: 'كتابة إعدادات بناء الحاوية بمبادئ الأمان مثل non-root وتجنب حفظ الأسرار.',
          },
        ],
        codeExample: {
          label: 'مثال Dockerfile مؤمن (Multi-stage + non-root user)',
          language: 'dockerfile',
          code: `FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser
EXPOSE 3000
CMD ["node", "src/server.js"]`,
          explanation:
            'استخدام alpine يقلل الحجم والثغرات، و--omit=dev يستبعد حزم التطوير، والأمر USER appuser يمنع التشغيل كـ root.',
        },
        practicalTask: {
          title: 'مراجعة أمان Dockerfile بسيط',
          steps: [
            'تأمل السطرين: FROM ubuntu:latest وCOPY .env /app/.env بدون سطر USER.',
            'اكتب 3 مخاطر أمنية مباشرة في الإعداد ده واقترح الإصلاح لكل واحدة.',
          ],
          expectedOutcome:
            'هتعرف تقرأ وتدقق ملفات الحاويات في مشاريع الويب والسحابة الحديثة.',
        },
        reviewPoints: [
          'Docker يشارك Host Kernel؛ لذا تأمين العزل وتشغيله بـ non-root ضرورة.',
          'تجنب استخدام :latest في الإنتاج؛ ثبت إصدارًا محددًا (Pinned Tag/Digest).',
          'امنع نسخ ملفات الأسرار .env داخل الصورة ومررها وقت التشغيل عبر Secrets Manager.',
        ],
      },
      {
        id: 'm10-l3',
        moduleId: 10,
        order: 3,
        title: 'DevSecOps وحماية خطوط CI/CD وإدارة الأسرار',
        englishSubtitle: 'Shift-Left Security, Secrets Scanning & CI/CD',
        durationMinutes: 13,
        summary:
          'إزاي ندمج الأمان جوه عملية التطوير والنشر الآلي (CI/CD) من أول لحظة بدل ما نفتكره بعد الاختراق.',
        explanation: [
          'مفهوم DevSecOps (أو Shift-Left Security) معناه إدخال الفحص الأمني مبكرًا داخل كل خطوة في بناء البرمجيات بدل ما يكون مراجعة واحدة متأخرة قبل الإطلاق بيوم. لما المطور يرفع كود (Pull Request)، خط CI/CD بيشغل فحوصات تلقائية: Secret Scanning (منع تسريب مفاتيح API)، SAST (فحص الكود)، SCA/Dependency Scanning (فحص ثغرات المكتبات)، وفحص صور Docker.',
          'الأسرار (Secrets زي API Keys وكلمات مرور قواعد البيانات ومفاتيح JWT) مينفعش تتحط جوه الكود (Hardcoded) أبدًا. مكانها في متغيرات بيئة محمية أو مدير أسرار (Vault / AWS Secrets Manager) مع تدوير دوري (Secret Rotation).',
          'من أخطر النقاط كمان حماية صلاحيات خط CI/CD نفسه: لازم تفعيل Branch Protection (ممنوع الرفع المباشر للـ main بدون مراجعة)، ومراقبة الصلاحيات الممنوحة للـ Runners والتأكد من سلامة ملفات الـ Actions/Plugins الخارجية.',
        ],
        realWorldExample: {
          title: 'منع تسريب مفتاح قاعدة بيانات قبل وصوله لـ GitHub',
          story:
            'فريق برمجي فعّل أداة فحص أسرار تلقائية (Pre-commit & CI Secret Scanning). لما مطور كتب رابط اتصال قاعدة البيانات بالغلط داخل الكود وحاول يرفعه، أوقف الفحص عملية الـ Merge وأبلغ المطور فورًا بإزالته وتدوير كلمة المرور.',
          takeaway:
            'الأتمتة في CI/CD تحمي المؤسسة من أخطاء بشرية طبيعية تتكرر كل يوم.',
        },
        terms: [
          {
            term: 'Shift-Left Security',
            meaning: 'إجراء الاختبارات الأمنية في مراحل مبكرة من التطوير لتقليل تكلفة الإصلاح والمخاطر.',
          },
          {
            term: 'Secrets Scanning',
            meaning: 'فحص آلي للكود والمستودعات لاكتشاف المفاتيح السرية وكلمات المرور المكشوفة.',
          },
          {
            term: 'SCA',
            meaning: 'Software Composition Analysis: فحص المكتبات الخارجية لاكتشاف الثغرات المعروفة والتراخيص.',
          },
          {
            term: 'Secret Rotation',
            meaning: 'استبدال وتجديد المفاتيح وكلمات المرور الحساسة دوريًا أو فور الاشتباه بتسريبها.',
          },
        ],
        practicalTask: {
          title: 'رسم خط CI/CD أمني مصغر',
          steps: [
            'رتّب 4 فحوصات تلقائية عند كل Pull Request: Secret Scan → SAST → Dependency Scan → Container Scan.',
            'حدد القرار لكل فحص لو ظهر خطأ Critical (فشل الـ Pipeline أم تحذير فقط؟).',
          ],
          expectedOutcome:
            'هتربط بين التطوير الحديث (DevOps) ومتطلبات الأمان الحديثة في سوق العمل.',
        },
        reviewPoints: [
          'إزالة المفتاح المسرب من commit جديد لا تكفي؛ المفتاح يظل في تاريخ Git ولازم يتغير (Rotate) فورًا.',
          'Branch Protection + Code Review تمنع التعديلات غير المصرح بها على فرع الإنتاج.',
          'CI/CD نفسها هدف عالي القيمة لأن لديها صلاحيات نشر على الإنتاج.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm10-q1',
        question: 'وفقًا لنموذج المسؤولية المشتركة في السحابة، من المسؤول دائمًا عن بيانات العملاء وصلاحيات IAM؟',
        options: [
          'مزود السحابة فقط',
          'العميل (المؤسسة المستخدمة للخدمة)',
          'شركة الكهرباء',
          'مزود خدمة الإنترنت فقط',
        ],
        correctIndex: 1,
        explanation: 'العميل مسؤول دائمًا عن أمان البيانات والهويات والصلاحيات (Security IN the Cloud) في جميع النماذج.',
      },
      {
        id: 'm10-q2',
        question: 'لماذا يُنصح بعدم تشغيل تطبيقات الويب داخل حاويات Docker بحساب root؟',
        options: [
          'لأن Docker يمنع الاتصال بالإنترنت لحساب root',
          'لتقليل خطر Container Escape والسيطرة على السيرفر المضيف عند اختراق التطبيق',
          'لأن حساب root لا يدعم TCP',
          'لزيادة حجم ملف الـ Image',
        ],
        correctIndex: 1,
        explanation: 'التشغيل بمستخدم غير root (USER appuser) يقلل أثر أي اختراق للتطبيق داخل الحاوية.',
      },
      {
        id: 'm10-q3',
        question: 'إذا تم رفع مفتاح API سري بالخطأ في مستودع Git عام، فما هو الإجراء الأول الصحيح؟',
        options: [
          'حذف السطر في commit جديد والاكتفاء بذلك',
          'تغيير اسم الملف فقط',
          'إبطال المفتاح وتدويره (Revoke & Rotate) فورًا وفحص السجلات لأي استخدام غير مصرح',
          'تحويل المفتاح لصيغة Base64',
        ],
        correctIndex: 2,
        explanation: 'تاريخ Git يحتفظ بالـ commit القديم ويمكن للروبوتات سرقته فورًا، لذا يجب إبطاله وتدويره حالًا.',
      },
    ],
  },
];
