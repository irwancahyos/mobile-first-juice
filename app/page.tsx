"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import Shape from "./components/Shape";
import ResultIcon from "./components/ResultIcon";
import Button from "./components/Button";
import IconButton from "./components/IconButton";
import TextInput from "./components/TextInput";
import { slides } from "./slides";

type Step = "home" | "tutorial" | "name" | "email" | "result" | "summary";

export default function Home() {
  const [step, setStep] = useState<Step>("home");
  const [slide, setSlide] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);
  const swiper = useRef<SwiperInstance | null>(null);
  const content = useRef<HTMLElement>(null);
  const transitioning = useRef(false);
  const previousStep = useRef<Step>("home");
  const previousShape = useRef<DOMRect | null>(null);
  const focusedStep = useRef<Step>("home");

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    const root = document.documentElement;
    const updateHeight = () => {
      const height = viewport?.height ?? window.innerHeight;
      root.style.setProperty("--app-height", `${Math.round(height)}px`);
      if (height < window.innerHeight - 100) window.scrollTo(0, 0);
    };
    updateHeight();
    viewport?.addEventListener("resize", updateHeight);
    viewport?.addEventListener("scroll", updateHeight);
    window.addEventListener("resize", updateHeight);
    return () => {
      viewport?.removeEventListener("resize", updateHeight);
      viewport?.removeEventListener("scroll", updateHeight);
      window.removeEventListener("resize", updateHeight);
      root.style.removeProperty("--app-height");
    };
  }, []);

  useEffect(() => {
    if (focusedStep.current === step) return;
    focusedStep.current = step;
    if (step === "name" || step === "email") {
      content.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    } else {
      content.current?.focus({ preventScroll: true });
    }
  }, [step]);

  useLayoutEffect(() => {
    if (!content.current) return;
    const screen = content.current;
    gsap.set(screen, { clearProps: "opacity,transform" });
    transitioning.current = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      previousShape.current = null;
      return;
    }

    const context = gsap.context(() => {
      const shape = screen.querySelector<HTMLElement>(".animation");
      const source = previousShape.current;
      const isSharedTransition =
        (step === "tutorial" && previousStep.current === "home") ||
        (step === "home" && previousStep.current === "tutorial");
      const timeline = gsap.timeline();

      if (isSharedTransition && shape && source) {
        const destination = shape.getBoundingClientRect();
        const x = source.left + source.width / 2 - destination.left - destination.width / 2;
        const y = source.top + source.height / 2 - destination.top - destination.height / 2;
        const scale = source.width / destination.width;
        const contentSelector = step === "home"
          ? ".thought, h1, .button"
          : ".tutorial-swiper, .tutorial-footer";

        timeline
          .fromTo(shape, { x, y, scale }, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "power3.out" })
          .fromTo(screen.querySelectorAll(contentSelector), { opacity: 0 }, { opacity: 1, duration: 0.3 }, "<");
      } else {
        timeline.fromTo(screen, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
      }
      previousShape.current = null;
    }, screen);
    return () => context.revert();
  }, [step]);

  useLayoutEffect(() => {
    if (step !== "home") return;
    const heading = content.current?.querySelector<HTMLHeadingElement>("h1");
    const highlight = heading?.querySelector<HTMLElement>("em");
    if (!heading || !highlight) return;

    const alignGradient = () => {
      const left = highlight.getBoundingClientRect().left - heading.getBoundingClientRect().left;
      highlight.style.setProperty("--gradient-offset", `${-left}px`);
    };

    alignGradient();
    const observer = new ResizeObserver(alignGradient);
    observer.observe(heading);
    observer.observe(highlight);
    return () => observer.disconnect();
  }, [step]);

  function navigate(next: Step) {
    if (transitioning.current || next === step) return;
    setError("");
    previousStep.current = step;
    if (!content.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(next);
      return;
    }
    transitioning.current = true;
    const screen = content.current;
    if ((step === "home" && next === "tutorial") || (step === "tutorial" && next === "home")) {
      previousShape.current = screen.querySelector<HTMLElement>(".animation")?.getBoundingClientRect() ?? null;

      const bounds = screen.getBoundingClientRect();
      const outgoing = screen.cloneNode(true) as HTMLElement;
      outgoing.setAttribute("aria-hidden", "true");
      outgoing.setAttribute("inert", "");
      Object.assign(outgoing.style, {
        position: "fixed",
        left: `${bounds.left}px`,
        top: `${bounds.top}px`,
        width: `${bounds.width}px`,
        height: `${bounds.height}px`,
        margin: "0",
        pointerEvents: "none",
        zIndex: "1",
      });
      const outgoingShape = outgoing.querySelector<HTMLElement>(".animation");
      if (outgoingShape) outgoingShape.style.visibility = "hidden";
      document.body.appendChild(outgoing);
      gsap.to(outgoing, { opacity: 0, duration: 0.2, onComplete: () => outgoing.remove() });
      setStep(next);
    } else {
      gsap.to(screen, { opacity: 0, y: -8, duration: 0.2, onComplete: () => setStep(next) });
    }
  }

  function goBack() {
    if (step === "tutorial" && slide > 0) {
      swiper.current?.slidePrev();
    } else if (step === "tutorial") {
      navigate("home");
    } else if (step === "name") {
      setSlide(2);
      navigate("tutorial");
    } else if (step === "email") {
      navigate("name");
    } else if (step === "result") {
      navigate("email");
    } else if (step === "summary") {
      navigate("result");
    }
  }

  function reset() {
    setName("");
    setEmail("");
    setSlide(0);
    navigate("home");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "name") {
      if (!name.trim()) {
        setError("Please enter your first name.");
        content.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
        return;
      }
      navigate("email");
    } else if (step === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Please enter a valid email address.");
        content.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
        return;
      }
      navigate("result");
    }
  }

  return (
    <main className={`app-shell app-${step} slide-${slide}`}>
      <header className="header">
        {step !== "home" && <IconButton className="icon-button back" onClick={goBack} label="Go back" icon="/assets/back.svg" iconWidth={16} iconHeight={14} />}
        <img className="logo" src="/assets/juicebox-logo.png" alt="juicebox" width={123} height={29} />
        <IconButton className="icon-button reset" onClick={reset} label="Reset" icon="/assets/refresh.svg" iconWidth={16} iconHeight={16} />
      </header>

      <section ref={content} className={`screen screen-${step}`} tabIndex={-1} aria-label={step === "home" ? "Introduction" : step === "tutorial" ? "Walkthrough" : step === "result" ? "Confirmation" : step === "summary" ? "Your results" : "Your details"}>
        {step === "home" && (
          <>
            <div className="home-visual">
              <Shape className="animation" />
              <span className="thought thought-one">WA businesses feel confident about future growth</span>
              <span className="thought thought-two">AI cant replace creativity</span>
              <span className="thought thought-three">Sales measure true success</span>
              <span className="thought thought-four">Human connection drives WA business</span>
              <span className="thought thought-five">The primary barrier to digital transformation is financial investment</span>
            </div>
            <h1>Compare your thoughts on <em>technology</em> with current industry opinions.</h1>
            <Button variant="purple" onClick={() => navigate("tutorial")}>Get a reality check</Button>
          </>
        )}

        {step === "tutorial" && (
          <>
            <h2 className="sr-only">Walkthrough</h2>
            <div className="tutorial-content">
              <Shape className="animation animation-small" />
              <Swiper modules={[A11y, Keyboard]} keyboard={{ enabled: true, pageUpDown: false }} a11y={{ enabled: true, containerRole: "region" }} speed={reducedMotion ? 0 : 600} initialSlide={slide} onSwiper={(instance) => { swiper.current = instance; }} onSlideChange={(instance) => setSlide(instance.activeIndex)} className="tutorial-swiper" aria-label="Introduction slides">
                {slides.map((item, index) => (
                  <SwiperSlide key={index} aria-hidden={index !== slide}>
                    <p aria-hidden="true">{item.content}</p>
                    <span className="sr-only">{item.text}</span>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="tutorial-footer">
              <p className="sr-only" role="status" aria-live="polite">Slide {slide + 1} of {slides.length}: {slides[slide].text}</p>
              <div className="pagination" aria-label={`Slide ${slide + 1} of ${slides.length}`}>
                {slides.map((_, index) => <Button key={index} variant="dot" className={index === slide ? "active" : ""} aria-label={`Go to slide ${index + 1}`} aria-current={index === slide ? "step" : undefined} onClick={() => swiper.current?.slideTo(index)} />)}
              </div>
              <Button variant={slide === slides.length - 1 ? "white" : "outline"} onClick={() => slide === slides.length - 1 ? navigate("name") : swiper.current?.slideNext()}>
                {slide === slides.length - 1 ? "Get started" : "Continue"}
              </Button>
            </div>
          </>
        )}

        {(step === "name" || step === "email") && (
          <form className="form-screen" onSubmit={submit} noValidate>
            <div className="form-prompt">
              <span className="form-icon" aria-hidden="true" />
              <h1>{step === "name" ? "Let’s start with the basics. Type in your first name." : "How should we contact you? Type in your email address."}</h1>
            </div>
            {step === "name" ? <TextInput id="first-name" label="First name" value={name} onChange={(value) => { setName(value); setError(""); }} error={error} /> : <TextInput id="email" type="email" label="Email address" value={email} onChange={(value) => { setEmail(value); setError(""); }} error={error} />}
          </form>
        )}

        {step === "result" && (
          <>
            <div className="result-content">
              <ResultIcon />
              <h1>Thanks, {name.trim()}! Now, it’s time to get a reality check.</h1>
              <p>This will take 2-3 minutes.</p>
            </div>
            <Button variant="white" onClick={() => navigate("summary")}>Continue</Button>
          </>
        )}

        {step === "summary" && (
          <>
            <div className="result-content summary-content">
              <Shape className="result-icon" />
              <h1>Input Result</h1>
              <dl className="summary">
                <div><dt>Name:</dt><dd>{name.trim()}</dd></div>
                <div><dt>Email:</dt><dd>{email.trim()}</dd></div>
              </dl>
            </div>
            <Button variant="white" onClick={reset}>Start again</Button>
          </>
        )}
      </section>
    </main>
  );
}
