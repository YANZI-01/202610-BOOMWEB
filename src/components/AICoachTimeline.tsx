import { scrollReveal } from './scrollReveal';
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Bell, Activity, ChartNoAxesCombined, Coffee, UsersRound, BedDouble } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function AICoachTimeline() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  // Create a scroll-linked animation for the timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const heightProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const timelineData = [
    {
      icon: <Coffee className="w-6 h-6 text-boom-green" />,
      time: "DAY1 - 21:00",
      title: t("生活有变化，训练有安排", "When life changes, training adapts"),
      subtitle: t("加班了，今晚的间歇还跑吗？", "I worked late. Should I still do intervals tonight?"),
      caption: t(
        "BOOM 结合身体状态、可用时间与备赛目标，建议今晚照常练、调整训练，还是先休息，并衔接好后面几天的课表。一次调整，始终围绕长期目标。",
        "BOOM considers how your body is doing, how much time you have, and what you’re training for. It suggests whether to train as planned, adjust tonight’s session, or rest, then updates the next few days of training so each adjustment supports your long-term goal.",
      ),
      img: "/boom-experience-overtime.webp",
      imageAlt: t("跑者在电脑前加班，BOOM 提示「今晚先休息，间歇暂缓」", "A runner works late at a laptop. BOOM suggests resting tonight and postponing intervals."),
    },
    {
      icon: <Activity className="w-6 h-6 text-[#FFFFFF]" />,
      time: "DAY2 - 14:00",
      title: t("把关键训练，安排在适合你的时候", "Schedule key workouts when you’re ready"),
      subtitle: t("下一次适合上强度，提前有准备。", "Know ahead of time when you’ll be ready to go hard again."),
      caption: t(
        "BOOM 预测下一次超量恢复黄金窗口，结合你的日程，建议何时练、练什么、练多大强度。身体状态有变化，窗口与训练安排随之更新。",
        "BOOM predicts your next optimal supercompensation window and uses your schedule to recommend when to train, what to do, and how hard to go. As your body’s condition changes, BOOM updates the window and your training plan.",
      ),
      img: "/boom-experience-training-window.webp",
      imageAlt: t("BOOM 提示恢复趋势好转，推荐 18:00–19:00 安排间歇跑", "BOOM shows improving recovery and recommends intervals between 18:00 and 19:00."),
    },
    {
      icon: <Bell className="w-6 h-6 text-boom-green" />,
      time: "DAY2 - 18:00",
      title: t("练到位，也知道何时该收", "Hit your training target and know when to stop"),
      subtitle: t("训练中有指导，达到目标有提醒。", "Get guidance as you train and a reminder when you reach your goal."),
      caption: t(
        "BOOM 根据训练中的实际负荷与身体反应，动态指导训练。通过语音交互与震动提醒，让你知道该继续、调整，还是结束，专注完成适合今天的训练。",
        "BOOM adapts its guidance to your actual training load and how your body responds. Voice interaction and vibration alerts tell you when to keep going, adjust, or stop, so you can focus on the workout that fits today.",
      ),
      img: "/boom-experience-live-guidance.webp",
      imageAlt: t("跑者收到 BOOM 提醒：本次负荷略高于计划，结束主训练，进入放松", "A runner receives a BOOM alert that the session load is slightly above plan and it’s time to cool down."),
    },
    {
      icon: <ChartNoAxesCombined className="w-6 h-6 text-boom-green" />,
      time: "DAY2- 21:00",
      title: t("练后反馈，让下一次更适合你", "Post-workout feedback helps tailor your next session"),
      subtitle: t("今晚怎么恢复，接下来几天怎么练？", "How should you recover tonight and train over the next few days?"),
      caption: t(
        "BOOM 结合实际完成情况、身体数据与你的主观感受，给出恢复建议，调整后续课表。持续追踪恢复与表现变化，逐步了解你对不同训练的反应，让每次安排都有反馈可循。",
        "BOOM uses what you completed, your body data, and how you felt to suggest recovery steps and adjust upcoming workouts. By tracking changes in recovery and performance, it learns how you respond to different workouts and uses that feedback to guide each session.",
      ),
      img: "/boom-experience-recovery-feedback.webp",
      imageAlt: t("跑者查看间歇课完成情况、备赛负荷进度和恢复建议", "A runner reviews a completed interval session, training progress, and recovery advice."),
    },
    {
      icon: <UsersRound className="h-6 w-6" />,
      title: t("有专业指导，也有同行伙伴", "Expert guidance and people to train with"),
      subtitle: t("找到适合你的教练，与目标相近的人一起备赛。", "Find a coach who’s right for you and prepare for race day with people who share your goals."),
      caption: t(
        "根据运动项目与训练目标，连接专业教练，获得进一步的判断与指导。\n加入训练小组，各自按适合自己的节奏训练，一起分享进展与备赛经验。",
        "Connect with a professional coach who understands your sport and training goals for more in-depth assessment and guidance.\nJoin a training group, train at your own pace, and share your progress and race prep experience.",
      ),
      img: "/boom-experience-training-group.webp",
      imageAlt: t("跑者和教练一起交流，BOOM 显示小组成员的训练建议", "Runners talk with their coach while BOOM shows training recommendations for the group."),
    },
    {
      icon: <BedDouble className="h-6 w-6" />,
      title: t("从工作到训练，再到每一晚恢复", "From work to workouts to recovery every night"),
      subtitle: t("轻松持续佩戴，让身体的变化被看见。", "Wear BOOM comfortably throughout the day and see how your body changes."),
      caption: t(
        "工作中的压力、训练中的消耗、睡眠中的恢复，共同影响下一次训练。BOOM 持续采集身体数据，让每一次建议都能考虑训练之外的生活。",
        "Work stress, training effort, and overnight recovery all shape your next workout. BOOM collects body data throughout the day and night so each recommendation accounts for life beyond training.",
      ),
      img: "/boom-experience-overnight-recovery.webp",
      imageAlt: t(
        "睡眠时佩戴 BOOM ONE，画面中的 BOOM 建议在夜间恢复低于平时时把下一堂训练改为轻松跑",
        "BOOM ONE worn during sleep, with an example recommendation to take the next run easy when overnight recovery is below usual.",
      ),
    },
  ];

  return (
    <section id="aicoach" className="py-20 md:py-32 bg-black relative" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
          <motion.h3
            {...scrollReveal(0)}
            className="text-boom-green font-display text-lg md:text-xl mb-4 font-medium tracking-wide"
          >
            06 // {t("BOOM体验", "BOOM Experience")}
          </motion.h3>
          <motion.h2
             {...scrollReveal(0.1)}
             className="text-3xl sm:text-4xl md:text-6xl font-bold font-display leading-tight"
          >
            {t('像一支顶级教练团队，', 'Like a top-tier coaching team, ')}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-boom-green to-white text-glow">{t('全天候为你提供个性化决策与建议', 'providing personalized decisions and guidance 24/7')}</span>
          </motion.h2>
          <motion.p
            {...scrollReveal(0.2)}
            className="text-boom-text-dim text-base md:text-lg max-w-3xl mx-auto mt-4 md:mt-6 whitespace-pre-line"
          >
            {t('把过去只有顶级运动员才能拥有的教练团队，带给每一个追求进步的人。\nBOOM 融合运动科学、人体科学、心理学与 AI，持续理解你的身体状态，并把复杂的人体数据转化为简单、易懂、真正愿意执行的决策与建议。\n因为真正改变身体的，从来不是数据，而是持续行动。', 'Bringing the coaching team previously only available to elite athletes to everyone striving for progress.\nBOOM integrates sports science, human science, psychology, and AI to continuously understand your body state and translate complex human data into simple, understandable, and actionable decisions and suggestions.\nBecause what truly changes the body is never data, but continuous action.')}
          </motion.p>
        </div>

        {/* Timeline Sequence */}
        <div className="relative">
           {/* Center Line Track */}
           <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 transform md:-translate-x-1/2"></div>

           {/* Animated fill line */}
           <motion.div
              style={{ height: heightProgress }}
              className="absolute left-6 md:left-1/2 top-0 w-[2px] bg-boom-green transform md:-translate-x-1/2 box-glow shadow-boom-green origin-top"
           ></motion.div>

           <div className="space-y-20 md:space-y-32">
             {timelineData.map((item, index) => {
               const isEven = index % 2 === 0;
               return (
                 <div key={index} data-scene={index} className="coach-stage relative flex flex-col md:flex-row items-center w-full">
                    {/* Node */}
                    <div className="coach-node absolute left-6 md:left-1/2 w-12 h-12 rounded-full bg-black border-2 border-white/20 transform md:-translate-x-1/2 -translate-x-1/2 flex items-center justify-center z-10 transition-colors duration-500 hover:border-boom-green group">
                       <div className="bg-boom-gray rounded-full p-2 group-hover:bg-boom-green/20 transition-colors">
                          {item.icon}
                       </div>
                    </div>

                    {/* Content Section (Left or Right) */}
                    <div className={`w-full md:w-1/2 pl-12 sm:pl-16 md:px-16 ${isEven ? 'md:pr-16 md:pl-0 md:text-right' : 'md:pl-16 md:pr-0 md:ml-auto'}`}>
                      <motion.div
                         {...scrollReveal(0)}
                      >
                         {item.time && (
                           <h5 className={`font-display font-medium tracking-wide mb-2 ${index === 1 ? 'text-[#FFFFFF]' : 'text-boom-green'}`}>{item.time}</h5>
                         )}
                         <h3 className="mb-1.5 text-[1.65rem] font-bold leading-tight text-white md:text-4xl">
                           {item.title}
                         </h3>
                         {item.subtitle && (
                           <p className="coach-subtitle text-lg text-boom-text-dim md:text-2xl">
                             {item.subtitle}
                           </p>
                         )}

                         <div className={`mt-6 flex ${isEven ? 'md:justify-end 2xl:-ml-12' : '2xl:-mr-12'}`}>
                           <figure className="coach-figure w-full max-w-xl">
                             <div className="aspect-video overflow-hidden rounded-2xl">
                               <img src={item.img} alt={item.imageAlt} className="w-full h-full object-cover" />
                             </div>
                             {item.caption && (
                               <figcaption className="mt-3 whitespace-pre-line text-left text-sm leading-relaxed text-boom-text-dim">
                                 {item.caption}
                               </figcaption>
                             )}
                           </figure>
                         </div>
                      </motion.div>
                    </div>
                 </div>
               )
             })}
           </div>
        </div>
      </div>
    </section>
  );
}
