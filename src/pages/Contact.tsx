import { FadeIn } from "@/components/helpers/FadeIn";
import { socials } from "@/data/socials";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronLeft, X } from "lucide-react";
import { Phone, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Contact = () => {
  const { resolvedTheme } = useTheme();
  const navigate = useNavigate();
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

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-6 pb-8 pt-6 sm:pt-12 sm:pb-24 space-y-8">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="flex w-fit items-center gap-3 text-md font-light tracking-tight text-muted-foreground cursor-pointer duration-200 hover:text-foreground"
        >
          <ChevronLeft size={20} strokeWidth={2.25} /> 返回首页
        </button>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 pt-4">
        {/* Left Side: Matter */}
        <div className="flex flex-col gap-10 justify-center">
          <FadeIn delay={0.1}>
            <h1 className="text-3xl font-light tracking-tight sm:text-4xl">
              联系我
            </h1>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              欢迎找我聊聊新项目、创意点子或合作机会。有问题想交流，或者只是想打个招呼，都可以给我留言。
            </p>
          </FadeIn>
        </div>

        {/* Right Side: Links */}
        <div className="flex flex-col gap-3 justify-center">
          {socials.map((social, index) => (
            <FadeIn key={social.name} delay={0.2 + index * 0.05}>
              <a
                href={social.href}
                onClick={social.action === "wechat" ? (event) => { event.preventDefault(); setShowWechat(true); } : social.href.startsWith("tel:") ? (event) => { event.preventDefault(); void copyPhone(); } : undefined}
                target={social.action || social.href.startsWith("mailto") || social.href.startsWith("tel:") ? undefined : "_blank"}
                rel={
                  social.action || social.href.startsWith("mailto") || social.href.startsWith("tel:") ? undefined : "noreferrer"
                }
                className="group flex items-center justify-between rounded-xl border border-dashed border-border/80 bg-card p-4 transition-all hover:border-foreground/30 hover:bg-muted/20"
              >
                <div className="flex items-center gap-4">
                  {social.action === "wechat" ? <MessageCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> : social.href.startsWith("tel:") ? <Phone className="h-6 w-6 text-sky-700 dark:text-sky-300" aria-hidden="true" /> : <img
                    src={
                      resolvedTheme === "dark" && social.darkIcon
                        ? social.darkIcon
                        : social.icon
                    }
                    alt=""
                    className="h-6 w-6 rounded-sm object-contain"
                  />}
                  <span className="text-base font-light tracking-tight">
                    {social.name}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            </FadeIn>
          ))}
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
      </div>
    </main>
  );
};

export default Contact;
