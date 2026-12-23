import type { Module, StudentProgress } from '../types/academy';
import { getModuleCompletionPercent, isModuleCompleted } from '../utils/progress';

export interface LearningStage {
  id: number;
  title: string;
  levelLabel: string;
  goal: string;
  outcome: string;
  prerequisite: string;
  moduleIds: number[];
  recommendedLabId?: string;
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    id: 1,
    title: 'المرحلة 1: المفاهيم والتهديدات والهوية',
    levelLabel: 'الأساسيات والتهديدات',
    goal: 'أساس الأمن السيبراني المعتمد عالميًا: ثالوث CIA والضوابط، الجهات المهدِّدة وأطر MITRE ATT&CK وKill Chain، وإدارة الهوية MFA وIAM والتصيد.',
    outcome: 'هتقدر تصنّف أي حادثة أو ضابط أمني بدقة، وتفهم مراحل الهجوم الحقيقية، وتحلل رسائل التصيد عبر SPF/DKIM/DMARC.',
    prerequisite: 'لا يتطلب خبرة أمنية مسبقة — ابدأ بالترتيب من الوحدة 1.',
    moduleIds: [1, 2, 3],
  },
  {
    id: 2,
    title: 'المرحلة 2: الشبكات والأنظمة وأدوات التحليل',
    levelLabel: 'الشبكات والأنظمة',
    goal: 'العمود الفقري التقني للمحلل: بروتوكولات TCP/IP وتحليل الحزم بـ Wireshark، دفاعات الشبكة Firewalls/IDS/IPS، أمان Linux وسطر الأوامر، وأحداث Windows ولغة SQL.',
    outcome: 'هتقرا ملفات PCAP وauth.log وEvent IDs وتكتب استعلامات SQL للتحقيق في السجلات وتفهم معمارية DMZ وVLAN وVPN.',
    prerequisite: 'يفضّل إنهاء المرحلة 1 لفهم لغة التهديدات والضوابط أولًا.',
    moduleIds: [4, 5, 6, 7],
    recommendedLabId: 'tool-ubuntu',
  },
  {
    id: 3,
    title: 'المرحلة 3: التشفير والويب والسحابة والأتمتة',
    levelLabel: 'الويب والسحابة والأتمتة',
    goal: 'المهارات الهندسية الأعلى طلبًا: التشفير الحديث وPKI/TLS، قائمة OWASP Top 10:2025 الكاملة، أمان السحابة وDocker وDevSecOps، وأتمتة الدفاع بـ Python.',
    outcome: 'هتقدر تراجع أمان تطبيقات الويب (A01-A10:2025)، وتؤمّن إعدادات السحابة والحاويات، وتبني أدوات Log Parsing وFIM بلغة Python.',
    prerequisite: 'ادخلها بعد إتقان الشبكات وسطر أوامر Linux في المرحلة 2.',
    moduleIds: [8, 9, 10, 11],
    recommendedLabId: 'tool-burp',
  },
  {
    id: 4,
    title: 'المرحلة 4: العمليات الأمنية والتحقيق والحوكمة',
    levelLabel: 'العمليات والحوكمة',
    goal: 'شغل الفرق الحقيقية داخل الشركات: مركز SOC ومنصات SIEM/SOAR/EDR، الاستجابة للحوادث والتحليل الجنائي الرقمي، وإدارة المخاطر وإطار NIST CSF 2.0 ومسار الشهادات.',
    outcome: 'هتكون مستوعب الصورة كاملة من رصد التنبيه الأولي حتى كتابة تقرير الحادثة المهني وبناء خطة شهاداتك ومشاريع GitHub.',
    prerequisite: 'المرحلة الختامية لربط كل المهارات التقنية بعمل الشركات الفعلي.',
    moduleIds: [12, 13, 14],
    recommendedLabId: 'tool-autopsy',
  },
];

export function getStageForModule(moduleId: number): LearningStage {
  return (
    LEARNING_STAGES.find((stage) => stage.moduleIds.includes(moduleId)) ??
    LEARNING_STAGES[0]
  );
}

export function getStageProgress(
  stage: LearningStage,
  modules: Module[],
  progress: StudentProgress,
) {
  const stageModules = modules.filter((m) => stage.moduleIds.includes(m.id));
  const totalLessons = stageModules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = stageModules.reduce(
    (sum, m) =>
      sum + m.lessons.filter((l) => progress.completedLessons.includes(l.id)).length,
    0,
  );
  const completedModules = stageModules.filter((m) => isModuleCompleted(m, progress)).length;
  const averagePercent =
    stageModules.length > 0
      ? Math.round(
          stageModules.reduce(
            (sum, m) => sum + getModuleCompletionPercent(m, progress),
            0,
          ) / stageModules.length,
        )
      : 0;
  const nextIncompleteModule =
    stageModules.find((m) => !isModuleCompleted(m, progress)) ?? stageModules[0];
  const nextIncompleteLesson =
    stageModules
      .flatMap((m) => m.lessons)
      .find((l) => !progress.completedLessons.includes(l.id)) ??
    stageModules[0]?.lessons[0];

  return {
    stageModules,
    totalLessons,
    completedLessons,
    completedModules,
    totalModules: stageModules.length,
    averagePercent,
    completed: completedModules === stageModules.length && stageModules.length > 0,
    nextIncompleteModule,
    nextIncompleteLesson,
  };
}

export function getCurrentLearnerStage(
  modules: Module[],
  progress: StudentProgress,
): LearningStage {
  for (const stage of LEARNING_STAGES) {
    const info = getStageProgress(stage, modules, progress);
    if (!info.completed) return stage;
  }
  return LEARNING_STAGES[LEARNING_STAGES.length - 1];
}
