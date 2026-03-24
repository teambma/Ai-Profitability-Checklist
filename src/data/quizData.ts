export interface Question {
  id: string;
  text: string;
  tooltip: string;
}

export interface Category {
  id: string;
  title: string;
  subtitle: string;
  questions: Question[];
}

export const quizData: Category[] = [
  {
    id: "lead-gen",
    title: "Lead Generation & Response Speed",
    subtitle: "Are you catching every lead, or just most of them?",
    questions: [
      {
        id: "lg1",
        text: "Do you know your average lead response time right now?",
        tooltip: "Not what you aim for, what actually happens. If you're not sure, that's the answer."
      },
      {
        id: "lg2",
        text: "Do leads that come in after business hours get a response within the hour?",
        tooltip: "After-hours leads are some of the highest-intent leads you'll receive. Most businesses lose them."
      },
      {
        id: "lg3",
        text: "Is there a single person or system responsible for every incoming lead, no exceptions?",
        tooltip: "If the answer depends on who's working, leads are falling through the cracks."
      },
      {
        id: "lg4",
        text: "Do you know which of your lead sources produces the highest-quality leads?",
        tooltip: "Not the most leads, the best ones. Spending money on the wrong source is an invisible drain."
      },
      {
        id: "lg5",
        text: "Can you tell, right now, how many uncontacted leads are sitting in your pipeline?",
        tooltip: "If you had to look it up, the number is probably higher than you expect."
      },
      {
        id: "lg6",
        text: "Is your lead capture the same quality on weekends and evenings as during business hours?",
        tooltip: "Most businesses have a significant gap here. Most don't know how big it is."
      },
      {
        id: "lg7",
        text: "If your best salesperson was out sick for a week, would lead response stay consistent?",
        tooltip: "If the honest answer is no, you have a system problem, not a people problem."
      }
    ]
  },
  {
    id: "follow-up",
    title: "Follow-Up Systems & Pipeline Leakage",
    subtitle: "What actually happens after the first contact?",
    questions: [
      {
        id: "fu1",
        text: "Is your follow-up sequence written down somewhere, or does it live in people's heads?",
        tooltip: "If it's in someone's head, it only works when that person has a good day."
      },
      {
        id: "fu2",
        text: "Do you know what percentage of leads you contact at least five times before moving on?",
        tooltip: "Most businesses stop at two. The majority of sales happen between follow-up four and eight."
      },
      {
        id: "fu3",
        text: "Are prospects being followed up across more than one channel, not just email or just phone?",
        tooltip: "Single-channel follow-up misses people who simply prefer a different medium."
      },
      {
        id: "fu4",
        text: "When a prospect goes quiet, is there a defined re-engagement process, or does the lead just die?",
        tooltip: "Silent prospects are not dead prospects. Most have just gotten busy."
      },
      {
        id: "fu5",
        text: "Can anyone on your team pick up a prospect conversation mid-stream, or is that knowledge one person's?",
        tooltip: "If your CRM only one person updates, your follow-up only works when that one person is around."
      },
      {
        id: "fu6",
        text: "Have you ever audited how many leads from the last six months received only one contact attempt?",
        tooltip: "Run this number. It will be uncomfortable. That discomfort is the most valuable thing in this checklist."
      },
      {
        id: "fu7",
        text: "Do you have a system to flag 'stalled' deals automatically?",
        tooltip: "Don't let deals rot. Automated alerts for inactive leads help you focus on what's moving."
      }
    ]
  },
  {
    id: "sales-cycle",
    title: "Sales Cycle & Conversion",
    subtitle: "Where do deals slow down or quietly disappear?",
    questions: [
      {
        id: "sc1",
        text: "Do you know your average sales cycle length from first contact to closed deal?",
        tooltip: "If you don't have this number, you can't improve it. Measuring it is the first step."
      },
      {
        id: "sc2",
        text: "Can you identify the specific stage where most deals stall or drop off?",
        tooltip: "Every pipeline has a leak. The question is whether you know where yours is."
      },
      {
        id: "sc3",
        text: "Do prospects receive relevant information automatically between sales conversations?",
        tooltip: "The gap between your calls is where deals go cold. Most businesses leave that gap completely empty."
      },
      {
        id: "sc4",
        text: "Is your pricing and proposal process consistent, or does it vary by person or circumstance?",
        tooltip: "Inconsistent proposals create unnecessary friction and slow down yes decisions."
      },
      {
        id: "sc5",
        text: "When a prospect says 'I need to think about it', is there a defined next step, or does the deal just wait?",
        tooltip: "Most businesses have no real answer to this. The deal waits. Then it disappears."
      },
      {
        id: "sc6",
        text: "Do you know your close rate and has it improved or declined in the last twelve months?",
        tooltip: "A declining close rate is an early warning sign. A stable one might mean you're not seeing the full picture."
      }
    ]
  },
  {
    id: "content-marketing",
    title: "Content & Marketing Consistency",
    subtitle: "Is your message showing up reliably, or only when someone has time?",
    questions: [
      {
        id: "cm1",
        text: "Does your business publish content on a consistent schedule, not just when someone gets around to it?",
        tooltip: "Inconsistency signals instability to prospects, even when the business itself is rock solid."
      },
      {
        id: "cm2",
        text: "Is there a documented content process, or does it depend on one person's bandwidth?",
        tooltip: "If one person going on holiday stops your content, you have a dependency, not a system."
      },
      {
        id: "cm3",
        text: "Do you know which content, emails, posts, videos that actually produces leads or conversations?",
        tooltip: "Most businesses produce content with no idea what's working. That's expensive guesswork."
      },
      {
        id: "cm4",
        text: "Is your messaging consistent across your website, social media, and emails?",
        tooltip: "Inconsistent messaging creates confusion. Confused prospects don't buy."
      },
      {
        id: "cm5",
        text: "Are you repurposing your best-performing content, or starting from scratch every time?",
        tooltip: "Most businesses sit on content that performed well and never use it again. That's leaving value on the table."
      },
      {
        id: "cm6",
        text: "Can your marketing run for two weeks if the person responsible is unavailable?",
        tooltip: "If not, your marketing depends on heroic daily effort and heroic effort eventually runs out."
      },
      {
        id: "cm7",
        text: "Do leads and existing customers hear from you at least twice a month?",
        tooltip: "Out of sight is out of mind. Most businesses go quiet for months then wonder why conversion drops."
      }
    ]
  },
  {
    id: "ops-capacity",
    title: "Operations & Team Capacity",
    subtitle: "What's eating time that shouldn't need a person?",
    questions: [
      {
        id: "oc1",
        text: "Do you know how many hours per week your team spends on tasks that follow the exact same steps every time?",
        tooltip: "Repetitive, rules-based work is the single most common source of hidden capacity loss in growing businesses."
      },
      {
        id: "oc2",
        text: "Are there manual data transfers between any of your tools, someone copying from one system to another?",
        tooltip: "If anyone on your team is manually moving data between systems, that's a fixable problem costing real time daily."
      },
      {
        id: "oc3",
        text: "Can your operations run at full speed if two key people are unavailable for a week?",
        tooltip: "If the answer is no, your operations depend on individuals rather than systems. That's a risk."
      },
      {
        id: "oc4",
        text: "Do you know which internal processes your team finds most frustrating or time-consuming?",
        tooltip: "The people doing the work know exactly where the drag is. Most businesses never ask them."
      },
      {
        id: "oc5",
        text: "Are internal approvals or sign-offs creating bottlenecks that slow down delivery or sales?",
        tooltip: "Approval chains are often invisible to leadership and extremely visible to the people waiting in them."
      },
      {
        id: "oc6",
        text: "Have you looked at how your team actually spends its time in the last 90 days?",
        tooltip: "Not how you think they spend it, how they actually do. The gap between the two is almost always surprising."
      },
      {
        id: "oc7",
        text: "Is there any task done every week that could be fully automated without reducing quality?",
        tooltip: "Most businesses have at least three. If nothing comes to mind immediately, ask your team, they'll know."
      }
    ]
  },
  {
    id: "ai-tools",
    title: "AI Tools, What You Have vs What You Need",
    subtitle: "Are your tools actually earning their place, or just occupying budget?",
    questions: [
      {
        id: "at1",
        text: "Can you list every AI or automation tool your business is currently paying for?",
        tooltip: "Most businesses can't do this without checking. If you can't list them, you can't evaluate them."
      },
      {
        id: "at2",
        text: "For each tool you're paying for, can you name one specific outcome it produced last month?",
        tooltip: "Not a feature it has. A result it generated. This is a harder question than it first appears."
      },
      {
        id: "at3",
        text: "Do your current tools connect to each other, or does someone manually bridge the gap?",
        tooltip: "Disconnected tools create manual work that cancels out the efficiency they were bought to create."
      },
      {
        id: "at4",
        text: "Was each tool bought to solve a specific problem, or because it seemed useful at the time?",
        tooltip: "Tools bought without a clear problem in mind rarely get used well. Be honest about this one."
      },
      {
        id: "at5",
        text: "Do you have clarity on which single AI investment would have the biggest impact on your business right now?",
        tooltip: "Not in general, in your specific business, with your specific bottlenecks. Most businesses don't."
      },
      {
        id: "at6",
        text: "Has your team been properly shown how to use the tools they're supposed to be using?",
        tooltip: "Underused tools are almost always a training issue, not a tool issue. The tool usually isn't the problem."
      }
    ]
  }
];
