export type Stage = "freshman" | "junior" | "senior";

export interface StageInfo {
  key: Stage;
  emoji: string;
  label: string;
  subtitle: string;
  initMessage: string;
  description: string;
}

export const stageConfigs: Record<Stage, StageInfo> = {
  freshman: {
    key: "freshman",
    emoji: "🎓",
    label: "大一 / 大二",
    subtitle: "初探索er",
    description: "探索鹅厂职业地图，了解腾讯业务版图、岗位体系，做好大学长期规划。",
    initMessage:
      "我想了解一下腾讯有哪些职业方向，大学期间可以做哪些准备？",
  },
  junior: {
    key: "junior",
    emoji: "🔍",
    label: "大三",
    subtitle: "找实习er",
    description: "寻找我的鹅厂位置，了解实习体系、能力要求与申请流程。",
    initMessage:
      "我想申请腾讯的实习，请你帮我判断我的能力适配的岗位，以及实习申请流程？",
  },
  senior: {
    key: "senior",
    emoji: "🚀",
    label: "大四 / 研究生",
    subtitle: "准入职er",
    description: "准备加入鹅厂大家庭，系统了解合同、薪酬、五险一金与试用期权益。",
    initMessage:
      "我即将入职，想系统了解一下合同、薪酬结构、五险一金和试用期权益。",
  },
};

export function getStageFromSearchParams(
  stage: string | null
): Stage {
  if (stage === "junior") return "junior";
  if (stage === "senior") return "senior";
  return "freshman";
}
