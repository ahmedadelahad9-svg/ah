import type { Module } from '../types/academy';

export const MODULES_PART_1: Module[] = [
  {
    id: 1,
    slug: 'security-concepts-controls',
    title: 'مبادئ وضوابط الأمن السيبراني',
    englishTitle: 'Security Concepts & Controls (SY0-701 1.0)',
    category: 'basics',
    difficulty: 'مبتدئ',
    summary:
      'المدخل الرسمي لعالم الأمن السيبراني طبقًا للنطاق الأول في CompTIA Security+ SY0-701: ثالوث الحماية CIA Triad، مبادئ AAA و Non-repudiation، تصنيف الضوابط الأمنية، ونموذج Zero Trust.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm1-l1',
        moduleId: 1,
        order: 1,
        title: 'الأمن السيبراني وثالوث الحماية CIA Triad',
        englishSubtitle: 'Cybersecurity & The CIA Triad',
        durationMinutes: 14,
        summary:
          'يعني إيه أمن سيبراني أصلًا، وإزاي بنقيّم أي نظام أو هجوم باستخدام المبادئ التلاتة الأساسية: السرية والسلامة والتوافر.',
        explanation: [
          'الأمن السيبراني (Cybersecurity) هو مجموعة الممارسات والضوابط التقنية والإدارية اللي هدفها حماية الأنظمة والشبكات والبيانات من الوصول غير المصرح به أو التعديل أو التعطيل. قبل ما تدرس أي أداة أو ثغرة، لازم الأول تفهم إنت بتحمي إيه بالظبط وليه.',
          'أشهر إطار أساسي في كل مناهج الأمن السيبراني العالمية — زي CompTIA Security+ SY0-701 — هو ثالوث CIA Triad، وبيتكون من تلات ركائز: Confidentiality (السرية: إن البيانات متتشفش غير من أشخاص مصرح ليهم عبر التشفير والصلاحيات)، Integrity (السلامة: إن البيانات متتعدلش في الطريق أو في التخزين من غير علمك عبر Hashing والتوقيع الرقمي)، وAvailability (التوافر: إن النظام والخدمة يفضلوا شغالين للمستخدمين وقت ما يحتاجوهم عبر النسخ الاحتياطي والحماية من DDoS).',
          'بجانب التلاتة دول في مبدأ رابع أساسي اسمه Non-repudiation (عدم الإنكار): معناه وجود دليل تقني زي Digital Signature أو سجل تدقيق Audit Log يمنع الشخص إنه ينكر إنه نفذ عملية معينة أو بعت رسالة أو عدل قاعدة بيانات.',
        ],
        realWorldExample: {
          title: 'تسريب قاعدة بيانات بسبب ضعف صلاحيات التخزين',
          story:
            'شركة تجارة إلكترونية رفعت ملفات فواتير العملاء على خدمة تخزين سحابي (Cloud Storage) وتركت الصلاحية Public Read بالغلط. البيانات متمسحتش والموقع فضل شغال، لكن أي شخص على الإنترنت قدر يفتح الفواتير ويحمّلها.',
          takeaway:
            'الحادثة دي ضربت ركيزة Confidentiality (السرية) مباشرة، رغم إن Integrity وAvailability كانوا لسه سُلام.',
        },
        terms: [
          {
            term: 'Confidentiality',
            meaning: 'السرية — منع أي شخص غير مصرح له من الاطلاع على البيانات الحساسة.',
          },
          {
            term: 'Integrity',
            meaning: 'السلامة — ضمان عدم تعديل البيانات أو تلفها سواء أثناء النقل أو التخزين.',
          },
          {
            term: 'Availability',
            meaning: 'التوافر — ضمان بقاء الأنظمة والبيانات متاحة للعمل عند الحاجة إليها.',
          },
          {
            term: 'Non-repudiation',
            meaning: 'عدم الإنكار — إثبات تقني يوثق من نفذ العملية ويمنعه من إنكارها لاحقًا.',
          },
        ],
        practicalTask: {
          title: 'تصنيف 4 حوادث أمنية حسب CIA Triad',
          steps: [
            'اكتب 4 مواقف: (1) هجوم حجب خدمة DDoS أوقف موقع بنك، (2) تسريب ملف كلمات مرور، (3) تعديل قيمة فاتورة أثناء إرسالها، (4) حذف سجل معاملات مالية.',
            'حدد لكل موقف أنهي ركيزة أو أكتر اتضربت من CIA Triad.',
            'اقترح ضابط تقني واحد لكل موقف يقلل الخطر.',
          ],
          expectedOutcome:
            'هتقدر تربط أي ثغرة أو هجوم هتدرسه قدام بالأثر الفعلي بتاعه على المؤسسة.',
        },
        reviewPoints: [
          'DDoS بيضرب Availability، أما تسريب البيانات بيضرب Confidentiality.',
          'التعديل غير المصرح به في البيانات بيضرب Integrity.',
          'Non-repudiation بيتحقق غالبًا بالتوقيع الرقمي وسجلات التدقيق الموثقة.',
        ],
      },
      {
        id: 'm1-l2',
        moduleId: 1,
        order: 2,
        title: 'تصنيف الضوابط الأمنية ومبادئ AAA',
        englishSubtitle: 'Security Controls & AAA Framework',
        durationMinutes: 15,
        summary:
          'إزاي نختار نوع الضابط الأمني الصح (وقائي، كاشف، تصحيحي) وإزاي نظام AAA بيدير كل دخول للأنظمة.',
        explanation: [
          'في Security+ SY0-701 بنصنف الضوابط الأمنية (Security Controls) من زاويتين. الزاوية الأولى هي الفئة (Category): Technical (تقنية زي Firewall والتشفير)، Operational (تشغيلية زي تدريب الموظفين والحراسات)، Managerial (إدارية زي السياسات وتقييم المخاطر)، وPhysical (مادية زي الأقفال وكاميرات المراقبة).',
          'الزاوية التانية هي الوظيفة (Control Type): Preventive (وقائي بيمنع الهجوم قبل ما يحصل زي MFA وACL)، Detective (كاشف بيرصد الهجوم وهو بيحصل أو بعده زي SIEM وIDS)، Corrective (تصحيحي بيرجع النظام لوضعه الطبيعي زي Restore من Backup)، Deterrent (رادع زي لافتات التحذير القانونية)، Compensating (تعويضي لما الحل الأساسي يكون غير متاح)، وDirective (توجيهي زي سياسة استخدام مقبول AUP).',
          'عشان نضمن وصول منظم لأي شبكة أو سيرفر، بنعتمد على إطار AAA: Authentication (التحقق من الهوية: إنت مين؟)، Authorization (التخويل: مسموح لك توصل لإيه؟)، وAccounting (المحاسبة والتتبع: عملت إيه وإمتى؟ وده بيتسجل في Logs).',
        ],
        realWorldExample: {
          title: 'كشف محاولة دخول غير مصرح بها على سيرفر SSH',
          story:
            'شركة بتستخدم Firewall بيسمح بالاتصال من عناوين IP محددة فقط (Preventive)، وسيرفر Linux بيبعت سجلات الدخول لنظام مراقبة SIEM (Detective)، وعند اكتشاف اختراق بيتم عزل الحساب واسترجاع آخر نسخة سليمة (Corrective).',
          takeaway:
            'الاعتماد على طبقة حماية واحدة غلط — الأمان الحقيقي مبني على تداخل أنواع الضوابط (Defense in Depth).',
        },
        terms: [
          {
            term: 'Preventive Control',
            meaning: 'ضابط وقائي يهدف لمنع وقوع الحادثة قبل حدوثها مثل Firewall وMFA.',
          },
          {
            term: 'Detective Control',
            meaning: 'ضابط كاشف يرصد الأنشطة غير الطبيعية وينبه لها مثل IDS وSIEM.',
          },
          {
            term: 'Corrective Control',
            meaning: 'ضابط تصحيحي يعالج الضرر ويعيد التشغيل مثل استعادة النسخ الاحتياطية.',
          },
          {
            term: 'AAA Framework',
            meaning: 'ثلاث مراحل التحكم في الوصول: Authentication وAuthorization وAccounting.',
          },
        ],
        practicalTask: {
          title: 'بناء مصفوفة ضوابط لخدمة بريد شركة',
          steps: [
            'ارسم جدول فيه 3 أعمدة: Preventive، Detective، Corrective.',
            'اكتب مثالين حقيقيين تحت كل عمود لحماية البريد الإلكتروني للشركة.',
            'صنّف كل مثال هل هو Technical أم Operational أم Managerial.',
          ],
          expectedOutcome:
            'هتستوعب الفرق العملي بين فئة الضابط ووظيفته زي أسئلة امتحان Security+ بالظبط.',
        },
        reviewPoints: [
          'الفئة (Technical/Managerial/Operational/Physical) غير الوظيفة (Preventive/Detective/Corrective).',
          'Defense in Depth معناه تعدد طبقات الدفاع عشان لو طبقة وقعت التانية تحمي.',
          'Authentication بتسبق Authorization وAccounting بتوثق كل خطوة بعدهم.',
        ],
      },
      {
        id: 'm1-l3',
        moduleId: 1,
        order: 3,
        title: 'نموذج Zero Trust وإدارة التغيير Change Management',
        englishSubtitle: 'Zero Trust Architecture & Change Management',
        durationMinutes: 13,
        summary:
          'ليه مبقاش ينفع نثق في أي جهاز حتى لو جوه شبكة الشركة، وإزاي إدارة التغيير بتمنع الأعطال والثغرات الجديدة.',
        explanation: [
          'زمان كان تصميم الشبكات يعتمد على فكرة "جدار قوي من بره وثقة كاملة من جوه". المشكلة إن الموظفين دلوقتي بيشتغلوا عن بُعد والخدمات بقت على السحابة (Cloud)، ولو مهاجم دخل جهاز واحد جوه الشركة يقدر يتحرك بحرية (Lateral Movement). هنا ظهر نموذج Zero Trust ومبدؤه الأساسي: Never Trust, Always Verify.',
          'Zero Trust بيتقسم لقسمين رئيسيين حسب NIST وSecurity+: Control Plane (العقل اللي بيقرر الصلاحية في كل طلب باستخدام Policy Engine وIdentity Provider) وData Plane (المسار الفعلي اللي بتعدي فيه البيانات عبر Policy Enforcement Point زي بوابة أو Proxy). مفيش ثقة تلقائية بناءً على موقعك أو عنوان IP الداخلي.',
          'أما Change Management (إدارة التغيير) فهي عملية رسمية بتتحكم في أي تعديل في السيرفرات أو قواعد Firewall أو الأكواد قبل ما يتنفذ في الإنتاج (Production): طلب تغيير، تحليل أثر ومخاطر، موافقة رسمية، اختبار في بيئة معزولة، وخطة رجوع (Rollback Plan) لو التعديل عمل مشكلة.',
        ],
        realWorldExample: {
          title: 'تعديل قاعدة Firewall بدون اختبار ولا Rollback Plan',
          story:
            'مهندس شبكات عدّل قاعدة Firewall على سيرفر الإنتاج مباشرة وقت الذروة عشان يقفل منفذ مشبوه، فبالغلط قفل اتصال قاعدة البيانات وعطّل خدمة الدفع لساعتين لأن مفيش نسخة احتياطية من الإعدادات ولا خطة رجوع.',
          takeaway:
            'الأمان مش معناه تقفل كل حاجة بعشوائية؛ التغيير بدون Change Management بيضرب Availability وممكن يفتح ثغرات بالغلط.',
        },
        terms: [
          {
            term: 'Zero Trust',
            meaning: 'نموذج أمني يرفض الثقة الضمنية ويفرض التحقق المستمر من الهوية والجهاز لكل طلب.',
          },
          {
            term: 'Least Privilege',
            meaning: 'مبدأ أقل صلاحية: منح المستخدم أو الخدمة الحد الأدنى من الصلاحيات لأداء عمله فقط.',
          },
          {
            term: 'Change Management',
            meaning: 'إجراءات رسمية لمراجعة واعتماد واختبار أي تعديل تقني قبل تطبيقه في الإنتاج.',
          },
          {
            term: 'Rollback Plan',
            meaning: 'خطة جاهزة لإرجاع النظام فورًا لحالته السابقة السليمة إذا فشل التعديل الجديد.',
          },
        ],
        practicalTask: {
          title: 'مراجعة عناصر طلب تغيير آمن (Change Request)',
          steps: [
            'تخيل إنك مطلوب منك تفتح منفذ 443 على سيرفر ويب جديد.',
            'اكتب 5 بنود قبل التنفيذ: سبب التغيير، المخاطر المحتملة، وقت التنفيذ، طريقة الاختبار، وخطوة Rollback.',
            'وضح إيه شرط Zero Trust اللي هيتطبق بعد فتح الخدمة.',
          ],
          expectedOutcome:
            'هتتعلم تفكر بعقلية مهندس أمني منظم قبل ما تغيّر أي إعداد حساس.',
        },
        reviewPoints: [
          'Zero Trust يطبق التحقق لكل جلسة وطلب بغض النظر عن مكان الجهاز.',
          'Control Plane يتخذ القرار وData Plane ينفذ القرار على حركة المرور.',
          'أي تعديل إنتاجي يحتاج موافقة، اختبار، وتوثيق Rollback Plan.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm1-q1',
        question: 'إذا تسبب هجوم DDoS في توقف موقع تجاري بالكامل عن العمل رغم عدم سرقة أي بيانات، فأي ركيزة من CIA Triad تضررت؟',
        options: ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'],
        correctIndex: 2,
        explanation: 'هجمات حجب الخدمة DDoS تستهدف تعطيل الوصول للخدمة، وهذا يضرب ركيزة التوافر Availability مباشرة.',
      },
      {
        id: 'm1-q2',
        question: 'نظام SIEM الذي يجمع السجلات ويرسل تنبيهًا عند رصد سلوك مشبوه يُصنف كضابط من نوع:',
        options: ['Preventive / Physical', 'Detective / Technical', 'Deterrent / Managerial', 'Corrective / Physical'],
        correctIndex: 1,
        explanation: 'نظام SIEM أداة برمجية (Technical) وظيفتها رصد وتحليل الأحداث والتنبيه عند الاشتباه (Detective).',
      },
      {
        id: 'm1-q3',
        question: 'ما هو المبدأ الأساسي الذي يقوم عليه نموذج Zero Trust؟',
        options: [
          'الثقة في أي جهاز متصل من داخل شبكة الشركة',
          'إلغاء كلمات المرور بالكامل داخل السحابة',
          'عدم الثقة الضمنية والتحقق المستمر من كل طلب وصول',
          'السماح بجميع الاتصالات الداخلية ومنع الخارجية فقط',
        ],
        correctIndex: 2,
        explanation: 'Zero Trust يعتمد على قاعدة Never Trust, Always Verify بحيث يتم التحقق من الهوية وسلامة الجهاز والصلاحية لكل طلب.',
      },
    ],
  },
  {
    id: 2,
    slug: 'threat-actors-vectors-frameworks',
    title: 'الجهات المهدِّدة ونواقل الهجوم وأطر التحليل',
    englishTitle: 'Threats, Vulnerabilities & MITRE ATT&CK',
    category: 'basics',
    difficulty: 'مبتدئ',
    summary:
      'افهم مين المهاجمين (Threat Actors)، إزاي بيوصلوا للهدف (Attack Vectors)، أنواع البرمجيات الخبيثة Malware، وإزاي المحللين بيستخدموا Cyber Kill Chain وMITRE ATT&CK.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm2-l1',
        moduleId: 2,
        order: 1,
        title: 'الجهات المهدِّدة ونواقل الهجوم Attack Vectors',
        englishSubtitle: 'Threat Actors, Motivations & Attack Surface',
        durationMinutes: 14,
        summary:
          'الفرق بين APT وInsider Threat وHacktivists، والفرق بين الثغرة والتهديد والخطر ونواقل الهجوم.',
        explanation: [
          'في تحليل الأمن السيبراني بنفرق بدقة بين 3 مصطلحات: Vulnerability (ثغرة أو نقطة ضعف في نظام أو إعداد)، Threat (جهة أو حدث محتمل ممكن يستغل الثغرة)، وRisk (احتمالية وحجم الضرر الفعلي لو التهديد استغل الثغرة فعلًا). أما Attack Surface (سطح الهجوم) فهو كل المنافذ والخدمات والحسابات والتطبيقات المكشوفة للمهاجم.',
          'الجهات المهدِّدة (Threat Actors) بتختلف في قدراتها ودوافعها: Nation-State / APT (مجموعات مدعومة من دول بتشتغل بتمويل ضخم وبتفضل متخفية لشهور للتجسس أو التخريب)، Cybercriminals (هدفهم الربح المادي زي Ransomware)، Insider Threats (موظفون أو متعاقدون حاليون أو سابقون عندهم صلاحيات داخلية)، Hacktivists (بدافع أيديولوجي)، وScript Kiddies (مبتدئين بيستخدموا أدوات جاهزة بدون فهم عميق).',
          'الناقل (Attack Vector) هو الطريق اللي المهاجم دخل منه، زي رسائل التصيد Phishing، ثغرات التطبيقات غير المحدثة، سرقة بيانات اعتماد، أخطاء إعدادات السحابة، أو هجمات سلسلة الإمداد (Supply Chain Attacks) لما يختراق مورد برمجيات عشان يوصل لعملائه.',
        ],
        realWorldExample: {
          title: 'اختراق عبر مورد برمجيات خارجي (Supply Chain)',
          story:
            'مؤسسة كانت محدثة كل سيرفراتها لكنها ثبتت تحديثًا رسميًا لأداة مراقبة من مورد خارجي تم اختراق خوادمه. التحديث نفسه حمل كودًا خبيثًا سمح للمهاجم بالوصول لشبكات عملاء كتير في وقت واحد.',
          takeaway:
            'تقييم أمان الموردين (Third-Party Risk) والتحقق من توقيع التحديثات الرقمي جزء أساسي من الأمن الحديث.',
        },
        terms: [
          {
            term: 'APT',
            meaning: 'تهديد مستمر متقدم: هجوم منظم وطويل المدى تنفذه غالبًا مجموعات عالية التمويل.',
          },
          {
            term: 'Attack Vector',
            meaning: 'المسار أو الوسيلة التي يستخدمها المهاجم للوصول إلى النظام المستهدف.',
          },
          {
            term: 'Attack Surface',
            meaning: 'مجموع النقاط والمنافذ والحسابات المكشوفة التي يمكن استغلالها لمهاجمة النظام.',
          },
          {
            term: 'Supply Chain Attack',
            meaning: 'هجوم يستهدف موردًا أو مكتبة خارجية موثوقة لاختراق المؤسسات التي تعتمد عليها.',
          },
        ],
        practicalTask: {
          title: 'تحليل سطح الهجوم لموقع تعليمي',
          steps: [
            'تخيل منصة تعليمية فيها: صفحة تسجيل دخول، رفع ملفات، API للدفع، ولوحة إدارة.',
            'اكتب 3 نواقل هجوم محتملة (Attack Vectors) لكل جزء.',
            'صنّف كل ناقل هل سببه إعداد خاطئ أم ثغرة كود أم خطأ بشري.',
          ],
          expectedOutcome:
            'هتبدأ تشوف أي تطبيق كخريطة واضحة للنقاط اللي محتاجة تقليل وحماية.',
        },
        reviewPoints: [
          'Risk يظهر عند التقاء Threat مع Vulnerability على Asset مهم.',
          'تقليل Attack Surface يعني قفل أي منفذ أو خدمة أو حساب غير مستخدم.',
          'Insider Threat أخطر أحيانًا لأنه يمتلك صلاحيات مشروعة بالفعل.',
        ],
      },
      {
        id: 'm2-l2',
        moduleId: 2,
        order: 2,
        title: 'أنواع البرمجيات الخبيثة Malware والثغرات الشائعة',
        englishSubtitle: 'Malware Types & Vulnerability Categories',
        durationMinutes: 15,
        summary:
          'الفرق التقني الدقيق بين Ransomware وTrojan وWorm وRootkit وSpyware، وإزاي نفرق بين Zero-Day والثغرات المعروفة.',
        explanation: [
          'مش كل برنامج ضار بيتصرف بنفس الطريقة، وعشان تحلل حادثة صح لازم تفرق بين الأنواع الرئيسية لـ Malware: Ransomware (بتشفر ملفات الضحية وتطلب فدية مقابل مفتاح الفك)، Trojan (برنامج بيتخفى كأنه أداة مفيدة لكنه ينفذ كودًا خبيثًا في الخلفية)، Worm (دودة بتنتشر تلقائيًا عبر الشبكة باستغلال ثغرات بدون تدخل المستخدم)، Spyware وKeylogger (بتتجسس وتسرق ضغطات الكيبورد أو بيانات الجلسات)، وRootkit (بتخفي وجودها على مستوى النظام أو النواة Kernel عشان تصعب اكتشافها).',
          'في جانب الثغرات (Vulnerabilities) بنركز على: Zero-Day (ثغرة غير معروفة للمطور ومفيش ليها Patch رسمي وقت الاستغلال)، Default/Misconfiguration (إعدادات افتراضية أو كلمات مرور ضعيفة)، Unpatched Software (برامج قديمة ليها تحديثات أمنية لكن متثبتتش)، وFirmware/Hardware Vulnerabilities.',
          'لترتيب أولويات الترقيع (Patching)، المجال بيعتمد على قاعدة بيانات CVE (معرّف فريد لكل ثغرة عامة) ومقياس CVSS (تقييم خطورة الثغرة من 0.0 إلى 10.0 بحيث 9.0–10.0 تعتبر Critical).',
        ],
        realWorldExample: {
          title: 'انتشار Worm داخلي عبر منفذ SMB غير محدث',
          story:
            'جهاز واحد داخل شبكة مكتب اتصاب ببرمجية فدية اعتمدت على آلية انتشار دودية (Worm) لاستغلال ثغرة قديمة في بروتوكول مشاركة الملفات SMB على المنفذ 445. في دقايق اتصابت عشرات الأجهزة اللي ماخدتش تحديث الأمان.',
          takeaway:
            'الجمع بين التحديثات السريعة وعزل الشبكة (Segmentation) بيوقف انتشار البرمجيات الدودية.',
        },
        terms: [
          {
            term: 'Ransomware',
            meaning: 'برمجية خبيثة تشفر بيانات الضحية أو تقفل النظام لطلب فدية مالية.',
          },
          {
            term: 'Rootkit',
            meaning: 'مجموعة أدوات خبيثة تخفي وجود البرمجية والعمليات الضارة عن نظام التشغيل وأدوات الحماية.',
          },
          {
            term: 'Zero-Day',
            meaning: 'ثغرة أمنية غير مكتشفة من المطور ولا يتوفر لها تصحيح رسمي بعد.',
          },
          {
            term: 'CVE / CVSS',
            meaning: 'CVE رقم تعريف عالمي للثغرة، وCVSS مقياس رقمي لدرجة خطورتها من 0 إلى 10.',
          },
        ],
        practicalTask: {
          title: 'التمييز بين 4 أنواع Malware في تقرير SOC',
          steps: [
            'اقرأ الأعراض: (أ) انتشار تلقائي بدون ضغط روابط، (ب) تشفير ملفات مع ملف README يطلب بيتكوين، (ج) برنامج مجاني يفتح Reverse Shell، (د) إخفاء عملية داخل Kernel.',
            'حدد نوع البرمجية في كل حالة.',
            'اكتب إجراء الوقاية الأساسي لكل حالة (مثال: Offline Backup لـ Ransomware).',
          ],
          expectedOutcome:
            'هتكتسب القدرة على قراءة وصف أي برمجية خبيثة وتصنيفها بسرعة في التحقيقات.',
        },
        reviewPoints: [
          'Worm تنتشر تلقائيًا عبر الشبكة، أما Trojan فيخدع المستخدم لتشغيله.',
          'أهم خط دفاع ضد Ransomware هو Offline Immutable Backups مع عزل الشبكة.',
          'الدرجة العالية في CVSS لا تكفي وحدها؛ راعي كمان هل الثغرة مستغلة فعليًا ومكشوفة للإنترنت.',
        ],
      },
      {
        id: 'm2-l3',
        moduleId: 2,
        order: 3,
        title: 'أطر تحليل الهجوم: Cyber Kill Chain وMITRE ATT&CK',
        englishSubtitle: 'Cyber Kill Chain & MITRE ATT&CK Framework',
        durationMinutes: 15,
        summary:
          'إزاي فرق الدفاع بتتتبع مراحل الهجوم كاملة وتتكلم لغة موحدة باستخدام التكتيكات والتقنيات (TTPs).',
        explanation: [
          'المهاجم المحترف مبيخترقش هدفه في خطوة واحدة؛ الهجوم بيمشي في مراحل متتابعة. نموذج Lockheed Martin Cyber Kill Chain بيقسم الهجوم لـ 7 مراحل: Reconnaissance (جمع معلومات)، Weaponization (تجهيز الحمولة الضارة)، Delivery (إرسالها)، Exploitation (استغلال الثغرة)، Installation (التثبيت للاستمرار Persistence)، Command & Control / C2 (فتح قناة تحكم عن بُعد)، وActions on Objectives (سرقة البيانات أو التشفير). لو قطعت أي مرحلة بدري، الهجوم بيقف.',
          'أما إطار MITRE ATT&CK فهو قاعدة معرفة عالمية مفتوحة بتوثق سلوك المهاجمين الفعلي بناءً على حوادث حقيقية. بيتكون من Tactics (التكتيكات = ليه المهاجم بيعمل الخطوة، زي Initial Access أو Credential Access أو Lateral Movement) وتحت كل تكتيك Techniques (التقنيات = إزاي بينفذها، زي T1566 Phishing أو T1059 Command and Scripting Interpreter).',
          'الفرق الجوهري بين IoCs وTTPs: الـ IoC (مؤشر اختراق) زي عنوان IP أو Hash ملف ضار ممكن المهاجم يغيره في ثواني، أما الـ TTP (التكتيك والتقنية والإجراء) فهو أسلوب عمل المهاجم نفسه واللي تغييره أصعب بكتير على المهاجم.',
        ],
        realWorldExample: {
          title: 'تحديد مرحلة الهجوم عبر MITRE ATT&CK في بلاغ SOC',
          story:
            'محلل SOC لاحظ تشغيل PowerShell مشفّر (Encoded) بعد فتح مرفق بريد إلكتروني، تلاه اتصال خارجي كل 60 ثانية بعنوان IP غير معروف. بدل ما يكتفي بوصف عشوائي، ربط الحادثة بـ T1566 (Phishing) ثم T1059.001 (PowerShell) ثم C2 Beaconing.',
          takeaway:
            'استخدام لغة MITRE ATT&CK بيوحد تواصل فريق التحقيق مع فريق الإدارة وبيكشف فجوات الرصد في النظام.',
        },
        terms: [
          {
            term: 'Cyber Kill Chain',
            meaning: 'نموذج من 7 مراحل يصف تتابع الهجوم السيبراني من الاستطلاع حتى تنفيذ الهدف.',
          },
          {
            term: 'MITRE ATT&CK',
            meaning: 'قاعدة معرفة عالمية تصنف تكتيكات وتقنيات المهاجمين بناءً على رصد حوادث حقيقية.',
          },
          {
            term: 'IoC',
            meaning: 'مؤشر اختراق تقني مثل Hash ملف أو IP أو Domain مرتبط بنشاط خبيث.',
          },
          {
            term: 'TTP',
            meaning: 'التكتيكات والتقنيات والإجراءات التي تصف سلوك وأسلوب المهاجم الفعلي.',
          },
        ],
        codeExample: {
          label: 'مثال هيكلة ملاحظة محلل أمني مرتبطة بـ MITRE ATT&CK',
          language: 'yaml',
          code: `incident_id: INC-2026-0142
tactic_initial_access: T1566.001 (Spearphishing Attachment)
tactic_execution: T1059.001 (PowerShell)
tactic_c2: T1071.001 (Web Protocols Beaconing)
ioc_domain: update-check.example[.]net
action: Isolate host + Block domain + Reset user session`,
          explanation:
            'الربط المنظم بين معرّفات MITRE ATT&CK ومؤشرات IoC بيخلي فريق الاستجابة يفهم مدى تقدم المهاجم فورًا ويغطي الفجوة.',
        },
        practicalTask: {
          title: 'ترتيب مراحل هجوم واقعي على Kill Chain',
          steps: [
            'اقرأ السيناريو: جمع إيميلات موظفين من LinkedIn → تجهيز ملف PDF ضار → إرساله بالبريد → استغلال ثغرة قارئ الملفات → تشغيل مهمة مجدولة للاستمرارية → الاتصال بسيرفر خارجي → سحب قاعدة البيانات.',
            'ضع كل جملة قدام المرحلة المناسبة في Cyber Kill Chain.',
            'اقترح ضابط كشف أو منع لكل مرحلة.',
          ],
          expectedOutcome:
            'هتفهم إن الدفاع الناجح مش محتاج يوقف المهاجم في مرحلة واحدة بس، لكن في كل مرحلة يمر بيها.',
        },
        reviewPoints: [
          'Pyramid of Pain: التلاعب بـ TTPs أصعب على المهاجم من تغيير IP أو Hash.',
          'مقاطعة Cyber Kill Chain قبل Exploitation أو C2 بتقلل الضرر بشكل جذري.',
          'Tactics في ATT&CK بتشرح الهدف، وTechniques بتشرح الأسلوب.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm2-q1',
        question: 'ما هي البرمجية الخبيثة التي تنتشر تلقائيًا عبر الشبكة باستغلال ثغرات دون حاجة لتشغيل ملف يدوي من المستخدم؟',
        options: ['Trojan', 'Worm', 'Adware', 'Spyware'],
        correctIndex: 1,
        explanation: 'الدودة Worm تتميز بالقدرة على الانتشار الذاتي عبر الشبكات من خلال استغلال الثغرات المفتوحة.',
      },
      {
        id: 'm2-q2',
        question: 'ما الفرق الأساسي بين مؤشر الاختراق IoC ومفهوم TTPs؟',
        options: [
          'IoC يصعب تغييره بينما TTPs ثابتة كعنوان IP',
          'IoC قيمة تقنية يسهل على المهاجم تغييرها، بينما TTPs تصف أسلوب عمله وسلوكه',
          'IoC يستخدم في التشفير فقط وTTPs في الشبكات فقط',
          'لا يوجد فرق بين المصطلحين في التحليل الأمني',
        ],
        correctIndex: 1,
        explanation: 'المهاجم يمكنه توليد Hash جديد أو استئجار IP آخر بسهولة، لكن تغيير سلوكه وتقنياته (TTPs) أكثر تكلفة وصعوبة.',
      },
      {
        id: 'm2-q3',
        question: 'في إطار Cyber Kill Chain، أي مرحلة يبدأ فيها المهاجم بالاتصال بخادم خارجي لإرسال الأوامر للجهاز المخترق؟',
        options: ['Reconnaissance', 'Weaponization', 'Command & Control (C2)', 'Delivery'],
        correctIndex: 2,
        explanation: 'مرحلة Command & Control (C2) هي القناة التي يتحكم من خلالها المهاجم عن بُعد في الجهاز المصاب.',
      },
    ],
  },
  {
    id: 3,
    slug: 'iam-authentication-social-engineering',
    title: 'إدارة الهوية والصلاحيات والهندسة الاجتماعية',
    englishTitle: 'IAM, MFA, SSO & Social Engineering',
    category: 'defense',
    difficulty: 'مبتدئ',
    summary:
      'إزاي نتحقق من هوية المستخدمين بأمان (MFA، Passkeys، SSO، OAuth، RBAC/ABAC) وإزاي نحلل هجمات التصيد Phishing والهندسة الاجتماعية.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm3-l1',
        moduleId: 3,
        order: 1,
        title: 'المصادقة متعددة العوامل MFA وهجمات كلمات المرور',
        englishSubtitle: 'Authentication Factors, MFA, Passkeys & Attacks',
        durationMinutes: 14,
        summary:
          'العوامل التلاتة للمصادقة، ليه SMS مش أقوى نوع MFA، وإزاي تحمي من Brute Force وCredential Stuffing وMFA Fatigue.',
        explanation: [
          'المصادقة (Authentication) بتعتمد على تلات فئات مختلفة: Something You Know (حاجة تعرفها زي Password أو PIN)، Something You Have (حاجة تملكها زي تطبيق Authenticator أو مفتاح أمني FIDO2)، وSomething You Are (حاجة فيك زي البصمة أو الوجه). عشان يكون عندك MFA حقيقي لازم تجمع عاملين من فئتين مختلفتين — مش كلمتين مرور.',
          'المهاجمون بيستهدفوا كلمات المرور بأكتر من أسلوب: Brute Force (تجربة كل الاحتمالات)، Dictionary Attack (قائمة كلمات شائعة)، Credential Stuffing (تجربة إيميل وباسورد مسرّبين من موقع تاني لأن المستخدم بيكرر الباسورد)، Password Spraying (تجربة باسورد واحد شائع على مئات الحسابات عشان يتجنب قفل الحساب Account Lockout)، وMFA Fatigue / Push Bombing (إرسال عشرات طلبات الموافقة لحد ما المستخدم يوافق بالغلط).',
          'عشان كده المعيار الأقوى دلوقتي هو FIDO2 / Passkeys أو تطبيقات المصادقة مع Number Matching (إدخال رقم ظاهر على الشاشة)، ومعاها Password Manager بيولد كلمات مرور طويلة وفريدة لكل حساب.',
        ],
        realWorldExample: {
          title: 'اختراق حساب عبر هجوم MFA Fatigue',
          story:
            'موظف استخدم باسورد مكرر اتسرّب في موقع خارجي. المهاجم دخل بيه وبعت للموظف 30 إشعار موافقة Push في نص الليل. الموظف تعب وداس Approve عشان الإشعارات توقف، فدخل المهاجم على شبكة الشركة فورًا.',
          takeaway:
            'تفعيل Number Matching ومفاتيح FIDO2 مع توعية الموظفين بإبلاغ فريق الأمان فورًا يمنع MFA Fatigue.',
        },
        terms: [
          {
            term: 'MFA',
            meaning: 'المصادقة متعددة العوامل: استخدام عاملين أو أكثر من فئات مختلفة لإثبات الهوية.',
          },
          {
            term: 'Credential Stuffing',
            meaning: 'استغلال تسريبات كلمات مرور من موقع لتجربتها تلقائيًا على مواقع أخرى.',
          },
          {
            term: 'Password Spraying',
            meaning: 'تجربة عدد قليل من كلمات المرور الشائعة على عدد كبير من الحسابات لتفادي قفل الحساب.',
          },
          {
            term: 'Passkey / FIDO2',
            meaning: 'معيار مصادقة حديث مقاوم للتصيد يعتمد على مفاتيح تشفير عامة وخاصة مرتبطة بنطاق الموقع.',
          },
        ],
        practicalTask: {
          title: 'تدقيق عوامل الحماية لحساباتك الأساسية',
          steps: [
            'راجع أهم 3 حسابات عندك (البريد الأساسي، GitHub أو الدراسة، الحساب المالي).',
            'اتأكد إن كل حساب ليه كلمة مرور مختلفة وطويلة (14+ حرفًا أو عبر مدير كلمات مرور).',
            'فعّل تطبيق Authenticator أو Passkey بدل الاعتماد على SMS لوحده حيثما يتوفر.',
          ],
          expectedOutcome:
            'هتغلق أشهر ناقل اختراق حسابات على الإنترنت بأبسط وأقوى إجراء دفاعي.',
        },
        reviewPoints: [
          'Credential Stuffing سببه تكرار كلمات المرور بين المواقع.',
          'Password Spraying يتفادى Account Lockout بتجربة كلمة واحدة لكل حساب.',
          'مفاتيح FIDO2/Passkeys مقاومة للتصيد لأنها مربوطة بنطاق الموقع الحقيقي Domain.',
        ],
      },
      {
        id: 'm3-l2',
        moduleId: 3,
        order: 2,
        title: 'نماذج الصلاحيات: RBAC وABAC وSSO وFederation',
        englishSubtitle: 'Access Control Models, SSO, SAML & OAuth 2.0',
        durationMinutes: 15,
        summary:
          'الفرق بين منح الصلاحية حسب الدور أو الخصائص، وإزاي الشركات بتوحد تسجيل الدخول عبر SSO وOAuth وSAML.',
        explanation: [
          'بعد إثبات الهوية (Authentication)، بنحدد الصلاحيات (Authorization) باستخدام نماذج واضحة: RBAC (Role-Based Access Control: الصلاحيات مرتبطة بالدور الوظيفي زي "محلل SOC" أو "محاسب" بدل كل موظف لوحده)، ABAC (Attribute-Based Access Control: قرار دقيق يعتمد على خصائص زي وقت الدخول، الدولة، حالة الجهاز)، MAC (Mandatory Access Control: نظام صارم زي السري/السري للغاية)، وDAC (Discretionary Access Control: مالك الملف يقرر مين يوصل ليه زي Linux).',
          'في الشركات الكبيرة الموظف بيستخدم عشرات الأنظمة، فبدل باسورد منفصل لكل خدمة بنطبق SSO (Single Sign-On) وFederation عبر بروتوكولات قياسية: SAML 2.0 (شائع في أنظمة الشركات لتبادل توكيدات الهوية بصيغة XML)، OAuth 2.0 (لتفويض التطبيقات للوصول لمورد نيابة عنك باستخدام Tokens بدون ما تديهم الباسورد)، وOpenID Connect / OIDC (طبقة هوية مبنية فوق OAuth 2.0).',
          'قاعدة ذهبية في إدارة الصلاحيات هي Separation of Duties (فصل المهام): مينفعش نفس الشخص اللي يطلب تحويل مالي أو تعديل كود حساس هو نفسه اللي يوافق عليه وينفذه.',
        ],
        realWorldExample: {
          title: 'تكدس الصلاحيات (Privilege Creep) عند انتقال موظف',
          story:
            'موظف اتنقل من قسم الحسابات لقسم الدعم الفني، واتضافت له صلاحيات القسم الجديد من غير ما تتشال صلاحيات الحسابات القديمة. بعد سنة تم اختراق حسابه، فقدر المهاجم يوصل لبيانات القسمين معًا.',
          takeaway:
            'المراجعة الدورية للصلاحيات (Access Reviews) والاعتماد على RBAC مع إلغاء صلاحيات الدور السابق ضرورة أمنية.',
        },
        terms: [
          {
            term: 'RBAC',
            meaning: 'التحكم في الوصول حسب الدور الوظيفي لتسهيل الإدارة وتقليل الأخطاء.',
          },
          {
            term: 'ABAC',
            meaning: 'التحكم في الوصول بناءً على شروط وخصائص متعددة مثل الوقت والموقع وحالة الجهاز.',
          },
          {
            term: 'OAuth 2.0 / OIDC',
            meaning: 'OAuth للتفويض عبر رموز Token، وOIDC طبقة هوية فوقه لإثبات شخصية المستخدم.',
          },
          {
            term: 'Privilege Creep',
            meaning: 'تراكم صلاحيات قديمة لم يعد الموظف يحتاجها بعد تغيير دوره الوظيفي.',
          },
        ],
        practicalTask: {
          title: 'تصميم جدول RBAC بسيط لشركة صغيرة',
          steps: [
            'حدد 3 أدوار: Viewer (مشاهدة)، Analyst (قراءة وتحليل السجلات)، Admin (إدارة الإعدادات).',
            'حدد المسموح والممنوع لكل دور على 3 موارد: Logs، Firewall Rules، User Accounts.',
            'أضف قاعدة ABAC واحدة (مثال: تعديل Firewall مسموح فقط من شبكة الإدارة أو عبر VPN مع MFA).',
          ],
          expectedOutcome:
            'هتتقن التفكير المؤسسي في إدارة الصلاحيات بعيدًا عن الحسابات المشتركة.',
        },
        reviewPoints: [
          'OAuth 2.0 يركز على Authorization أما OIDC وSAML فيركزان على Authentication.',
          'RBAC أسهل في الإدارة من الصلاحيات الفردية، وABAC أكثر دقة ومرونة.',
          'فصل المهام Separation of Duties يمنع إساءة استخدام الصلاحية الواحدة.',
        ],
      },
      {
        id: 'm3-l3',
        moduleId: 3,
        order: 3,
        title: 'الهندسة الاجتماعية وتحليل رسائل التصيد Phishing',
        englishSubtitle: 'Social Engineering & Email Header Inspection',
        durationMinutes: 14,
        summary:
          'ليه أضعف حلقة غالبًا بتكون العنصر البشري، وإزاي تحلل رسالة بريد إلكتروني تقنيًا باستخدام SPF وDKIM وDMARC.',
        explanation: [
          'الهندسة الاجتماعية (Social Engineering) بتستغل التلاعب النفسي زي الاستعجال (Urgency)، الخوف، أو انتحال صفة مدير عشان تقنع الضحية تنفذ إجراء غير آمن. أشهر أشكالها: Phishing (بريد عام)، Spear Phishing (موجّه لشخص أو قسم محدد)، Whaling (موجّه لكبار التنفيذيين)، Vishing (مكالمة صوتية)، Smishing (رسالة SMS)، وBEC (Business Email Compromise: انتحال بريد شركة أو مورد لتغيير حساب بنكي).',
          'في الشغل الحقيقي مش بنكتفي بقراءة نص الإيميل بالعين؛ بنفحص الرأس التقني للرسالة (Email Headers) ونتأكد من 3 بروتوكولات مصادقة للبريد: SPF (بيحدد أنهي سيرفرات IP مسموح ليها تبعت باسم النطاق ده)، DKIM (بيضيف توقيع رقمي على الرسالة يثبت إنها متغيرتش في الطريق)، وDMARC (سياسة بتقول لسيرفر الاستقبال يعمل إيه لو SPF وDKIM فشلوا: None أو Quarantine أو Reject).',
          'قبل ما تضغط على أي رابط في رسالة، بص على النطاق الفعلي (Actual Domain) مش النص المعروض، ولاحظ هجمات تشابه الحروف (Typosquatting / Homograph) زي microsofft.com بدل microsoft.com.',
        ],
        realWorldExample: {
          title: 'محاولة احتيال عبر Business Email Compromise',
          story:
            'قسم المشتريات استقبل إيميل شكله من مورد معروف بيطلب تحديث رقم الحساب البنكي للفاتورة الجاية فورًا. المحلل الأمني فحص الـ Headers ولاحظ إن From Domain مشابه لكن ناقص حرف، وإن فحص SPF وDKIM الاتنين Failed.',
          takeaway:
            'فحص SPF/DKIM/DMARC مع قاعدة تأكيد أي تغيير مالي عبر قناة تواصل تانية موثقة بيمنع خسائر BEC.',
        },
        terms: [
          {
            term: 'BEC',
            meaning: 'اختراق أو انتحال البريد المؤسسي لخداع الموظفين وتحويل أموال أو تسريب بيانات.',
          },
          {
            term: 'SPF',
            meaning: 'سجل DNS يحدد عناوين الخوادم المصرح لها بإرسال بريد إلكتروني باسم النطاق.',
          },
          {
            term: 'DKIM',
            meaning: 'توقيع رقمي يُضاف لرأس الرسالة للتأكد من سلامتها ومصدرها.',
          },
          {
            term: 'DMARC',
            meaning: 'سياسة تحدد إجراء الخادم المستلم عند فشل فحصي SPF أو DKIM.',
          },
        ],
        codeExample: {
          label: 'مثال سطر Authentication-Results داخل Header رسالة بريد إلكتروني',
          language: 'text',
          code: `From: "Finance Support" <billing@paypaI-alerts.example>
Reply-To: urgent-verify@attacker-drop.example
Authentication-Results: spf=fail (sender IP not permitted)
  dkim=none (message not signed)
  dmarc=fail (p=reject)`,
          explanation:
            'لاحظ تلات إشارات خطر واضحة: اختلاف Reply-To عن From، حرف I كبير بدل l صغير في النطاق، وفشل SPF/DKIM/DMARC.',
        },
        practicalTask: {
          title: 'فحص رأس رسالة بريد (Show Original) في بريدك',
          steps: [
            'افتح أي رسالة إخبارية رسمية من خدمة معروفة في بريدك (تجنب فتح رسائل مشبوهة).',
            'اختار Show Original (في Gmail) أو View Source.',
            'ابحث عن سطور SPF وDKIM وDMARC واتأكد إن حالتهم PASS.',
          ],
          expectedOutcome:
            'هتعرف تتأكد بنفسك من مصدر أي رسالة بريدية بدل ما تحكم بالشكل الخارجي فقط.',
        },
        reviewPoints: [
          'SPF يتحقق من IP المرسِل، DKIM يضيف توقيع رقمي، DMARC يفرض السياسة.',
          'مراقبة Reply-To وReturn-Path تكشف كتير من محاولات الانتحال.',
          'Typosquatting يستغل أخطاء إملائية بسيطة في اسم النطاق لخداع العين.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm3-q1',
        question: 'أي من الاختيارات التالية يُعد مصادقة متعددة العوامل MFA حقيقية؟',
        options: [
          'كلمة مرور + سؤال سري عن اسم المدرسة',
          'كلمة مرور + رمز PIN من 4 أرقام',
          'كلمة مرور + تطبيق Authenticator على الهاتف أو مفتاح FIDO2',
          'رقمان سريان مختلفان من الذاكرة',
        ],
        correctIndex: 2,
        explanation: 'MFA الحقيقية تتطلب عاملين من فئتين مختلفتين: Something You Know (كلمة مرور) + Something You Have (هاتف/مفتاح FIDO2).',
      },
      {
        id: 'm3-q2',
        question: 'لماذا يلجأ المهاجمون لهجوم Password Spraying بدل تجربة مئات كلمات المرور على حساب واحد؟',
        options: [
          'لتقليل استهلاك البطارية',
          'لتفادي تفعيل قفل الحساب Account Lockout',
          'لأنه يفك تشفير SHA-256 مباشرة',
          'لإيقاف خدمة DNS في الشبكة',
        ],
        correctIndex: 1,
        explanation: 'تجربة كلمة مرور واحدة شائعة على مئات الحسابات لا تتجاوز حد المحاولات الفاشلة المسموح به لكل حساب منفرد.',
      },
      {
        id: 'm3-q3',
        question: 'أي بروتوكول بريد إلكتروني يحدد الإجراء الواجب اتخاذه (Quarantine أو Reject) إذا فشل كل من SPF وDKIM؟',
        options: ['SMTP', 'POP3', 'DMARC', 'IMAP'],
        correctIndex: 2,
        explanation: 'DMARC هي السياسة المرتبطة بـ SPF وDKIM لتوجيه الخادم المستلم إلى قبول الرسالة أو عزلها أو رفضها.',
      },
    ],
  },
  {
    id: 4,
    slug: 'network-protocols-packet-analysis',
    title: 'أمان الشبكات والبروتوكولات وتحليل الحزم',
    englishTitle: 'Networking, Ports, Protocols & Wireshark',
    category: 'networking',
    difficulty: 'متوسط',
    summary:
      'الأساس الشبكي الضروري لكل محلل أمني حسب roadmap.sh وGoogle Cybersecurity: طبقات TCP/IP، أهم المنافذ الحساسة، فك شفرة حزم Wireshark، وهجمات الشبكة.',
    estimatedHours: 4,
    lessons: [
      {
        id: 'm4-l1',
        moduleId: 4,
        order: 1,
        title: 'نموذج TCP/IP، العناوين IP وCIDR، والمنافذ الحساسة',
        englishSubtitle: 'TCP/IP, IP Addressing, CIDR & Critical Ports',
        durationMinutes: 16,
        summary:
          'إزاي البيانات بتسافر على الشبكة، الفرق بين TCP وUDP، وإيه المنافذ اللي أي مهاجم أو مدافع بيبص عليها أول حاجة.',
        explanation: [
          'كل هجوم أو دفاع شبكي بيحصل جوه طبقات نموذج TCP/IP (أو OSI ذو السبع طبقات): Application (التطبيق زي HTTP وDNS وSSH)، Transport (النقل زي TCP الموثوق اللي بيعمل 3-Way Handshake، أو UDP السريع اللي مش بيستنى تأكيد زي DNS)، Internet/Network (التوجيه عبر IP)، وLink (الشبكة المحلية عبر MAC Address وARP).',
          'عنوان IPv4 بيتقسم لـ Public IP (ظاهر على الإنترنت) وPrivate IP (داخلي جوه الشبكة زي 10.0.0.0/8 و172.16.0.0/12 و192.168.0.0/16). الرقم اللي بعد الشرطة / اسمه CIDR وبيحدد عدد العناوين جوه الشبكة الفرعية (مثال: /24 فيها 256 عنوان إجمالي منهم 254 متاح للأجهزة).',
          'المنفذ (Port) من 0 إلى 65535 هو رقم الخدمة على الجهاز. كمحلل أمن سيبراني لازم تحفظ المنافذ الحرجة دي: 21 (FTP غير مشفر)، 22 (SSH آمن)، 23 (Telnet غير مشفر وخطر)، 25 (SMTP بريد)، 53 (DNS)، 80 (HTTP)، 443 (HTTPS)، 445 (SMB مشاركة ملفات Windows)، و3389 (RDP سطح مكتب بعيد). وجود 23 أو 445 أو 3389 مفتوحين للإنترنت إنذار خطر فوري.',
        ],
        realWorldExample: {
          title: 'اختراق شبكة عبر منفذ RDP 3389 مكشوف للإنترنت',
          story:
            'سيرفر داخلي اتفتح عليه المنفذ 3389 على الإنترنت العام مباشرة من غير VPN. في أقل من ساعات رصدت الماسحات الآلية (Scanners) المنفذ وبدأت هجمات تخمين كلمة مرور (Brute Force) عليه.',
          takeaway:
            'خدمات الإدارة زي SSH وRDP وSMB مينفعش تتكشف للإنترنت العام أبدًا؛ لازم تتعزل خلف VPN وMFA.',
        },
        terms: [
          {
            term: 'TCP 3-Way Handshake',
            meaning: 'عملية إنشاء اتصال موثوق بين طرفين عبر 3 رسائل: SYN ثم SYN-ACK ثم ACK.',
          },
          {
            term: 'CIDR',
            meaning: 'طريقة تدوين لتحديد نطاق عناوين الشبكة الفرعية مثل 192.168.1.0/24.',
          },
          {
            term: 'Port',
            meaning: 'رقم منطقي (0-65535) يميز الخدمة أو التطبيق المستقبل للاتصال داخل الجهاز.',
          },
          {
            term: 'RDP / SMB',
            meaning: 'RDP (3389) للتحكم بسطح مكتب Windows عن بُعد، وSMB (445) لمشاركة الملفات.',
          },
        ],
        practicalTask: {
          title: 'مراجعة المنافذ المفتوحة على جهازك المحلي فقط',
          steps: [
            'افتح Terminal أو PowerShell على جهازك.',
            'شغّل الأمر ss -tulnp (على Linux) أو netstat -ano (على Windows).',
            'سجّل أي منفذ في حالة LISTEN وحدد هو يخص أنهي برنامج أو خدمة.',
          ],
          expectedOutcome:
            'هتعرف تراقب إيه الخدمات اللي شغالة وبتسمع على شبكتك بدل ما تخمّن.',
        },
        reviewPoints: [
          'استبدل Telnet (23) بـ SSH (22)، وHTTP (80) بـ HTTPS (443).',
          'TCP يضمن الترتيب والتأكيد، بينما UDP أسرع لكن بدون تحقق تسليم.',
          'ممنوع كشف SMB (445) أو RDP (3389) مباشرة للإنترنت العام.',
        ],
      },
      {
        id: 'm4-l2',
        moduleId: 4,
        order: 2,
        title: 'تحليل حزم البيانات باستخدام Wireshark (PCAP Analysis)',
        englishSubtitle: 'Packet Analysis & Wireshark Display Filters',
        durationMinutes: 16,
        summary:
          'إزاي تقرأ حركة الشبكة الفعلية وتستخدم فلاتر Wireshark عشان تلقط بيانات مسربة أو اتصالات مشبوهة في ثواني.',
        explanation: [
          'ملف PCAP (Packet Capture) هو تسجيل حرفي لكل حزمة بيانات عدّت على كارت الشبكة. برنامج Wireshark بيفتح الملفات دي ويخلّيك تحلل كل طبقة جوه كل Packet من Ethernet وIP لحد TCP وHTTP أو DNS.',
          'لأن الشبكة بيكون فيها آلاف الحزم في الثانية، أهم مهارة هي Display Filters. مثلًا: dns لعرض استعلامات الأسماء فقط، http.request لعرض طلبات الويب غير المشفرة، tcp.flags.syn == 1 && tcp.flags.ack == 0 لاكتشاف بدايات الاتصال أو فحص المنافذ، وip.addr == 192.168.1.10 لتتبع جهاز واحد.',
          'ميزة Follow TCP Stream في Wireshark بتجمعلك كل الحزم بتاعة محادثة واحدة وتعرضها كنص متسلسل مقروء. لو الاتصال HTTP غير مشفر، هتقرأ البيانات وكلمات المرور بنص واضح (Plaintext)، أما لو HTTPS/TLS فهتشوف Metadata زي SNI لكن المحتوى نفسه هيكون مشفر.',
        ],
        realWorldExample: {
          title: 'كشف إرسال بيانات دخول بنص واضح في شبكة داخلية',
          story:
            'أثناء تدقيق أمني داخلي بموافقة الإدارة، شغّل المحلل Wireshark وطبق فلتر http.request.method == "POST". لقى نظام قديم بيبعت اسم المستخدم وكلمة المرور بدون TLS فكل جهاز في نفس النطاق يقدر يقرأهم.',
          takeaway:
            'تحليل الحزم هو الطريقة الحاسمة للتأكد من إن البروتوكولات شغالة فعلًا بتشفير مش مجرد افتراض.',
        },
        terms: [
          {
            term: 'PCAP',
            meaning: 'صيغة ملفات قياسية لحفظ حركة الشبكة المسجلة لتحليلها لاحقًا.',
          },
          {
            term: 'Display Filter',
            meaning: 'شرط تصفية في Wireshark لإظهار حزم معينة فقط من التسجيل الكامل.',
          },
          {
            term: 'Plaintext',
            meaning: 'بيانات غير مشفرة يمكن لأي شخص يعترضها قراءتها مباشرة.',
          },
          {
            term: 'DNS Tunneling',
            meaning: 'تقنية لتسريب بيانات أو إرسال أوامر C2 مخفية داخل استعلامات DNS.',
          },
        ],
        codeExample: {
          label: 'أهم فلاتر Wireshark اليومية لمحللي الأمن السيبراني',
          language: 'text',
          code: `# استعلامات DNS فقط
dns
# طلبات HTTP غير المشفرة
http.request
# محاولات فتح اتصال TCP (مفيدة لرصد Port Scanning / SYN Flood)
tcp.flags.syn == 1 && tcp.flags.ack == 0
# حركة من أو إلى IP محدد
ip.addr == 10.10.20.5
# رصد بيانات مريبة أو استجابة فاشلة
http.response.code == 401 || http.response.code == 404`,
          explanation:
            'حفظ الـ 5 فلاتر دول بيخليك تنجز تحليل أولي لأي ملف PCAP في دقائق.',
        },
        practicalTask: {
          title: 'التقاط وتحليل استعلام DNS من جهازك',
          steps: [
            'افتح Wireshark على واجهة الإنترنت النشطة (بعد تثبيته من قسم الأدوات).',
            'اكتب dns في شريط الفلتر واضغط Enter.',
            'افتح موقع مثل example.com في المتصفح ثم اضغط Stop ولاحظ سطر Query وسطر Response.',
          ],
          expectedOutcome:
            'هتشوف بعينك إزاي اسم الموقع بيتحول لعنوان IP على الشبكة.',
        },
        reviewPoints: [
          'استخدم Wireshark فقط على شبكتك الشخصية أو بيئة مصرح بها.',
          'ملاحظة استعلامات DNS طويلة وعشوائية جدًا قد تشير لـ DNS Tunneling أو C2.',
          'HTTPS يحمي المحتوى (Payload) من القراءة في PCAP، لكنه لا يخفي IP الوجهة.',
        ],
      },
      {
        id: 'm4-l3',
        moduleId: 4,
        order: 3,
        title: 'هجمات الشبكة: Spoofing وMITM وDDoS',
        englishSubtitle: 'Network Attacks: ARP/DNS Spoofing, MITM & DoS',
        durationMinutes: 15,
        summary:
          'إزاي المهاجمين بيستغلوا ضعف البروتوكولات القديمة للتنصت أو التحويل أو تعطيل الخدمة وإزاي نوقفهم.',
        explanation: [
          'كتير من بروتوكولات الشبكة الأساسية اتصممت زمان بدون آلية تحقق قوية. هجوم ARP Spoofing (أو Poisoning) بيستغل إن الأجهزة بتصدق رسائل ARP بدون إثبات، فيبعث المهاجم رسالة مزورة للضحية والراوتر يقول لهم "أنا الطرف التاني"، وبكده يدخل في النص (On-Path / Man-in-the-Middle).',
          'هجوم DNS Spoofing بيغير رد DNS عشان يحول المستخدم لموقع مزور بنفس الاسم. أما هجمات DoS / DDoS (حجب الخدمة) فبتستهدف استنزاف موارد السيرفر أو عرض النطاق (Bandwidth) — زي SYN Flood اللي بيبعت آلاف رسائل SYN بدون ما يكمل الـ 3-Way Handshake فيملي جدول الاتصالات، أو Amplification Attacks عبر DNS/NTP.',
          'طرق الدفاع العملية بتشمل: DAI (Dynamic ARP Inspection) على سويتشات الشبكة لمنع ARP Spoofing، وDNSSEC للتوقيع الرقمي على ردود DNS، وTLS 1.3 مع HSTS لمنع قراءة أو تعديل البيانات حتى لو حصل اعتراض على الطريق، وRate Limiting + CDN لحجب هجمات DDoS.',
        ],
        realWorldExample: {
          title: 'هجوم SYN Flood ضد موقع حجز تذاكر',
          story:
            'قبل فتح باب الحجز مباشرة، تلقى السيرفر مئات آلاف طلبات SYN من عناوين IP متفرقة (Botnet) ولم ترد أي واحدة منها بـ ACK. امتلأت ذاكرة الاتصالات (Backlog Queue) وعجز المستخدمون الحقيقيون عن الاتصال.',
          takeaway:
            'تفعيل SYN Cookies وموازنة الأحمال وخدمات الحماية السحابية (DDoS Scrubbing/WAF) يمتص هذا النوع من الهجمات.',
        },
        terms: [
          {
            term: 'ARP Spoofing',
            meaning: 'إرسال رسائل ARP مزورة لربط عنوان IP بعنوان MAC الخاص بالمهاجم لاعتراض الاتصال.',
          },
          {
            term: 'On-Path (MITM)',
            meaning: 'هجوم يتمركز فيه المهاجم بين طرفي الاتصال للتجسس على البيانات أو تعديلها.',
          },
          {
            term: 'SYN Flood',
            meaning: 'هجوم DDoS يرسل سيلًا من طلبات SYN دون إكمال المصافحة الثلاثية لاستنزاف الخادم.',
          },
          {
            term: 'DNSSEC',
            meaning: 'امتداد أمني يضيف توقيعات رقمية لردود DNS لمنع التلاعب والتزوير.',
          },
        ],
        practicalTask: {
          title: 'ربط كل هجوم شبكي بأدق ضابط دفاعي',
          steps: [
            'اكتب الهجمات الأربعة: ARP Spoofing، DNS Spoofing، SYN Flood، Clear-text Sniffing.',
            'قصاد كل هجوم اكتب الضابط الدفاعي التقني المناسب (مثل DAI، DNSSEC، SYN Cookies، TLS).',
          ],
          expectedOutcome:
            'هتقدر تجاوب بدقة على أسئلة دفاعات الشبكات في مقابلات العمل وSecurity+.',
        },
        reviewPoints: [
          'ARP Spoofing يحدث فقط داخل نفس الشبكة المحلية (LAN/Broadcast Domain).',
          'DNSSEC يحمي من التزوير (Integrity) لكنه لا يشفر محتوى الاستعلام؛ التشفير يحتاج DoH أو DoT.',
          'التصفح عبر HTTPS/TLS يمنع تعديل وقراءة المحتوى حتى على شبكات Wi-Fi غير الموثوقة.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm4-q1',
        question: 'أي من المنافذ التالية يرتبط ببروتوكول مشاركة الملفات SMB الذي يُستغل كثيرًا لانتشار برمجيات الفدية داخليًا؟',
        options: ['Port 22', 'Port 53', 'Port 445', 'Port 443'],
        correctIndex: 2,
        explanation: 'المنفذ 445 خاص ببروتوكول SMB ويجب عدم تعريضه أبدًا للإنترنت العام.',
      },
      {
        id: 'm4-q2',
        question: 'ما هي ميزة فلتر Wireshark التالي: tcp.flags.syn == 1 && tcp.flags.ack == 0 ؟',
        options: [
          'عرض ردود DNS الناجحة فقط',
          'إظهار طلبات بدء اتصال TCP الجديدة (مفيدة لرصد Port Scanning أو SYN Flood)',
          'فك تشفير جلسات HTTPS تلقائيًا',
          'إيقاف التقاط الحزم مؤقتًا',
        ],
        correctIndex: 1,
        explanation: 'الفلتر يستخرج الحزم التي تحمل علم SYN فقط بدون ACK، وهي خطوة بدء اتصال TCP أو فحص المنافذ.',
      },
      {
        id: 'm4-q3',
        question: 'ما هو الضابط الأنسب لمنع هجوم ARP Spoofing على سويتشات الشبكة المحلية؟',
        options: ['HTTPS', 'Dynamic ARP Inspection (DAI)', 'DMARC', 'SQL Prepared Statements'],
        correctIndex: 1,
        explanation: 'ميزة DAI على السويتش تتحقق من صحة حزم ARP ومطابقتها مع جدول DHCP Snooping.',
      },
    ],
  },
  {
    id: 5,
    slug: 'network-defense-architecture',
    title: 'معمارية دفاعات الشبكة',
    englishTitle: 'Firewalls, IDS/IPS, DMZ, VLANs & VPN',
    category: 'networking',
    difficulty: 'متوسط',
    summary:
      'إزاي نصمم شبكة محمية من الداخل والخارج: الجدران النارية الحديثة NGFW، الفرق بين IDS وIPS، تقسيم الشبكة بـ VLAN وDMZ، وVPN وWAF.',
    estimatedHours: 3,
    lessons: [
      {
        id: 'm5-l1',
        moduleId: 5,
        order: 1,
        title: 'الجدران النارية Firewalls ومبدأ Default Deny',
        englishSubtitle: 'Stateful Firewalls, NGFW & ACL Rules',
        durationMinutes: 15,
        summary:
          'إزاي Firewall بيقرأ القواعد من فوق لتحت، الفرق بين Stateless وStateful وNGFW، وليه Default Deny هي القاعدة الذهبية.',
        explanation: [
          'الجدار الناري (Firewall) هو نقطة تفتيش بتقرر تسمح أو تمنع حركة الشبكة بناءً على قواعد مرتبة (ACL). الجيل القديم Stateless Packet Filter بيفحص كل حزمة لوحدها (IP وPort)، أما Stateful Firewall فبيتابع حالة الاتصال كاملة (Session State) فبيسمح بالرد على اتصال خرج من عندك بالفعل. أما NGFW (Next-Generation Firewall) فبيوصل لمستوى التطبيق (Layer 7) فيفهم نوع التطبيق، وهوية المستخدم، ويحتوي على IPS مدمج.',
          'قاعدة ذهبية في كتابة أي ACL: القواعد بتتقرأ من فوق لتحت (Top-to-Bottom) وأول قاعدة تطابق الحزمة بتتنفذ فورًا، وفي آخر الجدول دايمًا بتكون قاعدة Implicit/Default Deny (امنَع كل شيء آخر). يعني اسمح بالضروري فقط بالترتيب الأدق فوق، واقفل الباقي كله.',
          'أكبر خطأ إداري هو وضع قاعدة "Allow Any to Any" في منتصف أو أعلى الجدول بغرض حل مشكلة اتصال سريع ونسيانها، لأنها بتبطل كل القواعد اللي تحتها.',
        ],
        realWorldExample: {
          title: 'سيرفر قاعدة بيانات متاح مباشرة من الإنترنت',
          story:
            'فريق تطوير أضاف قاعدة مؤقتة تفتح المنفذ 5432 (PostgreSQL) من أي عنوان IP (0.0.0.0/0) لتسهيل الاختبار عن بُعد ونسي إغلاقها. بعد أيام تم اكتشافها عبر فحوصات تلقائية ومحاولة سحب البيانات.',
          takeaway:
            'تطبيق Default Deny وتحديد المصدر بدقة (Source IP محدد لسيرفر التطبيق فقط) يقفل الثغرة فورًا.',
        },
        terms: [
          {
            term: 'Stateful Firewall',
            meaning: 'جدار ناري يتتبع حالة الجلسات النشطة للتمييز بين الاتصال المشروع والمفاجئ.',
          },
          {
            term: 'NGFW',
            meaning: 'جدار ناري من الجيل الجديد يفحص مستوى التطبيق Layer 7 ويدمج قدرات IPS.',
          },
          {
            term: 'Default Deny',
            meaning: 'سياسة منع كل الاتصالات افتراضيًا والسماح فقط بما هو مصرح به صراحةً.',
          },
          {
            term: 'ACL',
            meaning: 'قائمة التحكم بالوصول التي تحدد قواعد السماح أو المنع المرتبة بالترتيب.',
          },
        ],
        codeExample: {
          label: 'مثال قواعد Firewall مرتبة بشكل سليم (من الأدق للأعم)',
          language: 'text',
          code: `# 1. Allow HTTPS to public web server only
ALLOW tcp FROM any TO 10.0.10.20 PORT 443
# 2. Allow web server to talk to DB server on PostgreSQL port
ALLOW tcp FROM 10.0.10.20 TO 10.0.30.10 PORT 5432
# 3. Allow admin SSH only from VPN subnet
ALLOW tcp FROM 10.99.0.0/24 TO 10.0.0.0/16 PORT 22
# 4. Implicit / Default Deny (Everything else blocked)
DENY any FROM any TO any`,
          explanation:
            'لاحظ إن قاعدة البيانات مش مفتوحة للإنترنت، وإن SSH مفتوح فقط من شبكة الـ VPN، وآخر سطر يقفل أي شيء آخر.',
        },
        practicalTask: {
          title: 'مراجعة قاعدة Firewall خاطئة وتصحيحها',
          steps: [
            'تأمل القاعدتين: (1) ALLOW any any، (2) DENY tcp any 10.0.30.10 5432.',
            'فسّر ليه القاعدة رقم 2 عمرها ما هتتنفذ.',
            'أعد كتابة القواعد بحيث تكون Default Deny في النهاية.',
          ],
          expectedOutcome:
            'هتتقن قراءة وتدقيق أي سياسة Firewall أو Security Group على السحابة.',
        },
        reviewPoints: [
          'الجدران النارية تطبق أول قاعدة مطابقة من الأعلى للأسفل.',
          'ممنوع فتح منافذ قواعد البيانات أو الإدارة لـ 0.0.0.0/0.',
          'Host-based Firewall على الجهاز نفسه مكمل لـ Network Firewall.',
        ],
      },
      {
        id: 'm5-l2',
        moduleId: 5,
        order: 2,
        title: 'أنظمة IDS وIPS وجدار حماية تطبيقات الويب WAF',
        englishSubtitle: 'IDS vs IPS, Signatures, Anomaly & WAF',
        durationMinutes: 14,
        summary:
          'الفرق الجوهري بين الكشف فقط (IDS) والمنع الفوري (IPS)، وإزاي WAF بيحمي مواقع الويب تحديدًا.',
        explanation: [
          'نظام IDS (Intrusion Detection System) بيشتغل خارج المسار الأساسي (Passive / SPAN Port): بيستقبل نسخة من الحركة ويحللها ولو لقى نشاط خبيث يبعت تنبيه (Alert) لفريق SOC من غير ما يعطل الاتصال. أما IPS (Intrusion Prevention System) فبيتحط في نص المسار (Inline): لو لقى حزمة خبيثة بيوقفها فورًا (Drop) قبل ما توصل للسيرفر.',
          'الأنظمة دي بتكشف الهجمات بطريقتين: Signature-based (مقارنة البيانات بتوقيعات أو أنماط هجمات معروفة — سريعة ودقيقة للهجمات القديمة لكنها ضعيفة أمام Zero-Day) وAnomaly/Heuristic-based (بناء Baseline للحركة الطبيعية والتنبيه لأي شذوذ — تكشف هجمات جديدة لكن فيها False Positives أكتر).',
          'أما WAF (Web Application Firewall) فهو خط دفاع متخصص في طبقة التطبيق (HTTP/HTTPS) بيتحط قدام المواقع والـ APIs عشان يرصد ويمنع هجمات الويب زي SQL Injection وXSS، وهو مبيغنيش عن كتابة كود آمن لكنه طبقة دفاع قوية.',
        ],
        realWorldExample: {
          title: 'الفرق العملي بين False Positive وFalse Negative',
          story:
            'لو نظام IDS أطلق إنذارًا بسبب تحديث نظام مشروع، ده False Positive (إنذار كاذب يضيع وقت المحللين). أما لو عدّى هجوم حقيقي من غير أي إنذار، ده False Negative (أخطر حالة لأن الاختراق مر بصمت).',
          takeaway:
            'ضبط القواعد (Tuning) بشكل مستمر يقلل False Positives ويحافظ على تركيز فريق SOC.',
        },
        terms: [
          {
            term: 'IDS',
            meaning: 'نظام كشف التسلل: يراقب نسخة من حركة الشبكة ويرسل تنبيهات دون قطع الاتصال.',
          },
          {
            term: 'IPS',
            meaning: 'نظام منع التسلل: يعمل Inline داخل المسار لحظر الحزم الخبيثة فورًا.',
          },
          {
            term: 'WAF',
            meaning: 'جدار حماية متخصص لحماية تطبيقات الويب من هجمات HTTP مثل SQLi وXSS.',
          },
          {
            term: 'False Negative',
            meaning: 'فشل النظام في اكتشاف هجوم حقيقي رغم وقوعه.',
          },
        ],
        practicalTask: {
          title: 'اختيار الموضع المناسب: IDS أم IPS أم WAF؟',
          steps: [
            'حدد الحل الأنسب لكل حالة: (1) متابعة سلوك مشبوه على سيرفرات حساسة بدون مخاطرة انقطاع، (2) منع محاولات SQLi تلقائيًا على بوابة دفع إلكتروني، (3) حجب استغلال ثغرة شبكة معروفة فوريًا عند البوابة.',
          ],
          expectedOutcome:
            'هتعرف توظف كل طبقة دفاع في مكانها الصحيح في معمارية المؤسسة.',
        },
        reviewPoints: [
          'IDS يعمل Passive (خارج المسار)، أما IPS فيعمل Inline (داخل المسار).',
          'Signature detection ضد المعروف؛ Anomaly detection ضد الجديد وغير المعروف.',
          'WAF يحمي تطبيقات الويب مؤقتًا لكنه لا يغني عن إصلاح الكود من الجذر.',
        ],
      },
      {
        id: 'm5-l3',
        moduleId: 5,
        order: 3,
        title: 'تقسيم الشبكة DMZ وVLAN والوصول الآمن عبر VPN',
        englishSubtitle: 'Network Segmentation, DMZ, VLANs & VPNs',
        durationMinutes: 14,
        summary:
          'إزاي نعزل السيرفرات العامة عن الداخلية عشان لو جهاز اتخترق المهاجم ميتحركش بحرية في باقي الشركة.',
        explanation: [
          'لو كل أجهزة الشركة — من طابعة المكتب لموقع الويب لقاعدة البيانات — في شبكة واحدة مسطحة (Flat Network)، فأي اختراق بسيط هيتحول لكارثة بسبب الحركة الجانبية (Lateral Movement). الحل هو Network Segmentation: تقسيم الشبكة لأجزاء معزولة باستخدام VLANs (شبكات محلية افتراضية بتفصل الموظفين عن الضيوف عن السيرفرات) وقواعد Firewall بينهم.',
          'المنطقة منزوعة السلاح DMZ (Demilitarized Zone) هي منطقة معزولة بين الإنترنت والشبكة الداخلية بنحط فيها الخدمات اللي لازم تتشاف من بره زي Web Server أو Mail Gateway. لو المهاجم اخترق الويب سيرفر في DMZ، هيلاقي جدار ناري تاني مانعه يوصل مباشرة للشبكة الداخلية أو أجهزة الموظفين.',
          'عشان الموظف يشتغل من بره بأمان، بنستخدم VPN (Virtual Private Network) بيبني نفق مشفر (Encrypted Tunnel) عبر الإنترنت باستخدام بروتوكولات قوية زي IPsec أو WireGuard أو TLS. وفي بيئات Zero Trust الحديثة بيتستبدل VPN أحيانًا بـ ZTNA اللي بيدي وصول لتطبيق محدد فقط بدل الشبكة كلها.',
        ],
        realWorldExample: {
          title: 'وقف انتشار اختراق كاميرا ذكية داخل شركة',
          story:
            'مهاجم استغل كلمة مرور افتراضية في كاميرا مراقبة IoT متصلة بالإنترنت. لأن الشركة كانت حاطة أجهزة IoT في VLAN منفصلة وممنوع عنها الوصول لسيرفرات الحسابات، فضل الاختراق محصورًا بدون أي ضرر على البيانات.',
          takeaway:
            'عزل أجهزة IoT والضيوف (Guest Wi-Fi) في VLAN مستقلة خطوة دفاعية رخيصة وأثرها ضخم.',
        },
        terms: [
          {
            term: 'DMZ',
            meaning: 'منطقة شبكية معزولة تستضيف الخدمات المكشوفة للإنترنت لحماية الشبكة الداخلية.',
          },
          {
            term: 'VLAN',
            meaning: 'تقسيم منطقي للشبكة المحلية لعزل الأقسام المختلفة وتقليل الحركة الجانبية.',
          },
          {
            term: 'Lateral Movement',
            meaning: 'تحرك المهاجم من جهاز مخترق إلى أجهزة أخرى داخل نفس الشبكة للوصول لأهداف أثمن.',
          },
          {
            term: 'VPN / ZTNA',
            meaning: 'VPN ينشئ نفقًا مشفرًا للشبكة، وZTNA يمنح وصولًا مشروطًا لتطبيق محدد فقط.',
          },
        ],
        practicalTask: {
          title: 'رسم تقسيم مبدئي لشبكة مدرسة أو شركة',
          steps: [
            'قسّم الشبكة إلى 4 مناطق: DMZ، Internal Staff VLAN، Servers/DB VLAN، وGuest/IoT VLAN.',
            'اكتب قاعدتين توضح مين مسموح له يكلم مين (مثال: Staff → DMZ Web فقط على 443، وممنوع Guest → Staff).',
          ],
          expectedOutcome:
            'هتتكون عندك عقلية معماري شبكات آمنة تمنع الانهيار المتسلسل عند أي اختراق.',
        },
        reviewPoints: [
          'السيرفرات العامة تتحط في DMZ مش داخل الشبكة الداخلية.',
          'أجهزة IoT والضيوف يجب عزلها في VLAN مستقلة بدون وصول للبيانات الداخلية.',
          'أقوى بروتوكولين حديثين للـ VPN هما IPsec وWireGuard.',
        ],
      },
    ],
    quiz: [
      {
        id: 'm5-q1',
        question: 'إذا وضعت قاعدة ALLOW ANY ANY في أعلى جدول قواعد Firewall، فما الذي سيحدث؟',
        options: [
          'سيتم منع جميع الهجمات تلقائيًا',
          'ستسمح بكل الاتصال وتُبطل فاعلية قواعد المنع التي تحتها',
          'ستعمل فقط على المنفذ 443',
          'ستُفعّل التشفير على الشبكة',
        ],
        correctIndex: 1,
        explanation: 'الجدار الناري ينفذ أول قاعدة مطابقة من الأعلى للأسفل، لذا وضع Allow Any في الأعلى يلغي كل قواعد المنع التالية.',
      },
      {
        id: 'm5-q2',
        question: 'ما الفرق الأساسي بين نظام IDS ونظام IPS؟',
        options: [
          'IDS يحظر الحزم فورًا بينما IPS يراقب فقط',
          'IDS يراقب ويرسل تنبيهات خارج المسار، بينما IPS يعمل Inline ويمنع الحزم الخبيثة',
          'IDS يعمل مع HTTPS فقط وIPS مع HTTP فقط',
          'كلاهما أسماء مختلفة لنفس الميزة في المتصفح',
        ],
        correctIndex: 1,
        explanation: 'IDS كاشف سلبي Passive للتنبيه فقط، أما IPS فمانع نشط Inline لإسقاط الحزم الضارة قبل وصولها للهدف.',
      },
      {
        id: 'm5-q3',
        question: 'أين يُوضع خادم الويب المتاح للعامة في معمارية الشبكة الآمنة لتقليل خطر اختراق الشبكة الداخلية؟',
        options: [
          'بجانب قاعدة البيانات داخل نفس VLAN',
          'في شبكة الضيوف Wi-Fi',
          'داخل المنطقة المعزولة DMZ',
          'على نفس جهاز مدير النظام',
        ],
        correctIndex: 2,
        explanation: 'الـ DMZ تعزل الخوادم المواجهة للإنترنت بحيث لا يستطيع المهاجم الانتقال منها بحرية إلى الأصول الداخلية.',
      },
    ],
  },
];
