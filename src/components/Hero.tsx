import { useState, useEffect } from "react";
import { BadgeCheck, ChevronRight, X } from "lucide-react";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import SocialIcon from "./helpers/SocialIcon";
import { motion, AnimatePresence } from "framer-motion";
import { containerVariants, itemVariants } from "@/lib/motionVariants";

const LABELS = ["全栈开发人员", "我不是Vibe Coder❤"];

const Hero = () => {
  const [labelIdx, setLabelIdx] = useState(0);
  const [showWechat, setShowWechat] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText("13317414472");
      setCopiedPhone(true);
    } catch {
      setCopiedPhone(false);
    }
    setShowPhone(true);
  };

  useEffect(() => {
    const id = setInterval(() => setLabelIdx((i) => (i + 1) % LABELS.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="flex flex-col justify-center pt-32 pb-20 sm:pt-22 sm:pb-12" id="home">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-5 sm:space-y-10"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center mb-8 gap-[14px] sm:gap-[20px]"
        >
          <div className="flex shrink-0 items-center justify-center will-change-[transform,opacity] transform-gpu">
            {/* avatar */}
            <img
              src={`${import.meta.env.BASE_URL}images/profile-avatar.png`}
              alt={`${profile.name}的头像`}
              decoding="async"
              className="block h-35 w-35 shrink-0 rounded-full border-2 border-border object-cover object-center p-1 shadow-sm sm:h-40 sm:w-40"
            />
          </div>
          <div className="flex h-full flex-col justify-center gap-2 sm:gap-3">
            <h1 className="flex items-center gap-2 text-2xl font-normal tracking-tight text-foreground sm:text-2xl md:text-3xl">
              {profile.name}
              <span className="text-background shrink-0">
                <BadgeCheck color="currentColor" fill="#3b82f6" size={24} />
              </span>
            </h1>
            <div className="flex items-start gap-2.5 sm:gap-3">
              {socials.map(({ name, icon, darkIcon, href, action }) => (
                action === "wechat" ? (
                <a
                  key={name}
                  href={href}
                  onClick={(event) => { event.preventDefault(); setShowWechat(true); }}
                  aria-label={name}
                  className="border-0 hover:opacity-80 transition-opacity"
                >
                  <MessageCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400 sm:h-7 sm:w-7" aria-hidden="true" />
                </a>
                ) : href.startsWith("tel:") ? (
                  <button key={name} type="button" onClick={copyPhone} aria-label="复制电话号码" className="border-0 text-sky-700 transition-opacity hover:opacity-80 dark:text-sky-300">
                    <Phone className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                  </button>
                ) : (
                  <a key={name} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noreferrer"} aria-label={name} className="border-0 transition-opacity hover:opacity-80">
                    <SocialIcon icon={icon} darkIcon={darkIcon} alt={name} className="h-6 w-6 rounded p-0.5 sm:h-7 sm:w-7" />
                  </a>
                )
              ))}
            </div>
            {showWechat && (
              <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" role="dialog" aria-modal="true" aria-label="微信联系方式" onClick={() => setShowWechat(false)}>
                <div className="relative w-full max-w-sm rounded-xl border border-border bg-background p-5 shadow-xl" onClick={(event) => event.stopPropagation()}>
                  <button type="button" onClick={() => setShowWechat(false)} className="absolute right-3 top-3 rounded-md p-2 text-muted-foreground hover:text-foreground" aria-label="关闭微信二维码"><X className="h-5 w-5" /></button>
                  <img src={import.meta.env.BASE_URL + "images/wechat-qr.png"} alt="微信二维码" className="mx-auto aspect-square w-full max-w-xs object-contain" />
                  <p className="mt-4 text-center text-sm text-muted-foreground">微信号：Nikko_0714</p>
                </div>
              </div>
            )}
            {showPhone && (
              <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" role="dialog" aria-modal="true" aria-label="电话联系方式" onClick={() => setShowPhone(false)}>
                <div className="relative w-full max-w-sm rounded-xl border border-border bg-background p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
                  <button type="button" onClick={() => setShowPhone(false)} className="absolute right-3 top-3 rounded-md p-2 text-muted-foreground hover:text-foreground" aria-label="关闭电话信息"><X className="h-5 w-5" /></button>
                  <p className="text-lg font-medium">电话</p>
                  <p className="mt-3 text-muted-foreground">{copiedPhone ? "已复制：" : "复制失败，请手动复制："}13317414472</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-5 sm:space-y-6">
          <h1 className="max-w-full text-[1.7rem] font-normal tracking-tight leading-tight sm:text-[2.05rem] md:text-[2.15rem]">
            <AnimatePresence mode="wait">
              <motion.span
                key={labelIdx}
                className="inline-block"
                initial={{ opacity: 0, filter: "blur(8px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.4 }}
              >
                {LABELS[labelIdx]}
              </motion.span>
            </AnimatePresence>
            <span className="text-[0.85em] font-light text-muted-foreground sm:text-[0.90em]">
              学习系统实际运作方式以及如何编写简洁的代码
            </span>
          </h1>
          <p className="text-base font-light leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            我使用以下方式构建后端系统和简洁的接口：{" "}
            <span className="inline items-center gap-2 align-middle">
              {skills.filter((skill) => skill.name !== "Supabase").map((skill) => (
                <span
                  key={skill.name}
                  className="bg-card ml-1 inline-flex items-center gap-1.5 rounded-md border border-dashed px-2 py-1 text-xs text-foreground sm:px-2.5 sm:text-sm transition-colors hover:border-foreground/30"
                >
                  <TechIcon item={skill} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {skill.name}
                </span>
              ))}
            </span>{" "}
            — 注重细节，反应迅速。
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <a href="/contact">
              <Button size="lg">
                联系我
                <ChevronRight strokeWidth={2.25} />
              </Button>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

