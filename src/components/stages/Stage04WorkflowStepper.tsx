"use client";

import React, { useEffect, useState } from "react";
import { FileCheck2 } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/cien-project-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function Stage04WorkflowStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isWide, setIsWide] = useState(false);
  const activeStep = WORKFLOW_STEPS[activeIndex];

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsWide(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const handleStepKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (event.key === (isWide ? "ArrowRight" : "ArrowDown")) {
      next = (index + 1) % WORKFLOW_STEPS.length;
    } else if (event.key === (isWide ? "ArrowLeft" : "ArrowUp")) {
      next = (index - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = WORKFLOW_STEPS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveIndex(next);
    document.getElementById(`workflow-step-btn-${WORKFLOW_STEPS[next].stepNumber}`)?.focus();
  };

  return (
    <section id="quy-trinh" className="scroll-mt-20 bg-bg-sand py-20 lg:py-28 text-ink-primary">
      <div className="editorial-container space-y-10 lg:space-y-14">
        <SectionHeader
          eyebrow="Chặng 04 · Quy trình"
          title="Bốn bước từ khảo sát đến khi hoàn tất cải tạo."
          description="Bắt đầu bằng bảng hỏi 3 phút. Mỗi bước có cách thực hiện và kết quả bàn giao rõ ràng."
        />

        <Reveal className="lg:hidden">
          <ol className="workflow-reading">
            {WORKFLOW_STEPS.map((step) => (
              <li key={step.stepNumber} className="workflow-reading-step">
                <span className="workflow-reading-number" aria-hidden="true">{step.stepNumber}</span>
                <div className="min-w-0 space-y-3">
                  <p className="type-ui font-medium text-brand-cta-hover">{step.durationBadge}</p>
                  <h3 className="font-serif-editorial type-h3 text-ink-primary">{step.title}</h3>
                  <p className="type-body text-ink-secondary">{step.expandedDetail}</p>
                  <p className="workflow-reading-output type-ui text-ink-secondary">
                    <span className="font-medium text-brand-primary">Kết quả bàn giao</span><br />
                    {step.deliverableOutput}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="hidden space-y-8 lg:block">
          <div
            role="tablist"
            aria-label="Quy trình đồng hành của Gia An"
            aria-orientation={isWide ? "horizontal" : "vertical"}
            className="workflow-tabs"
          >
            {WORKFLOW_STEPS.map((step, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={step.stepNumber}
                  id={`workflow-step-btn-${step.stepNumber}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-completed={index < activeIndex}
                  aria-controls="workflow-active-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleStepKeyDown(event, index)}
                  className="workflow-tab"
                >
                  <span aria-hidden="true" className="workflow-marker" />
                  <span className="workflow-number">{step.stepNumber}</span>
                  <span className="workflow-tab-copy">
                    <span className="workflow-title">{step.title}</span>
                    <span className="workflow-meta">{step.durationBadge}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="workflow-active-panel"
            role="tabpanel"
            aria-labelledby={`workflow-step-btn-${activeStep.stepNumber}`}
            tabIndex={0}
            className="dark-surface workflow-panel"
          >
            <div key={activeStep.stepNumber} className="workflow-panel-content">
              <div className="space-y-3">
                <p className="workflow-panel-label">Bước {activeStep.stepNumber} / 04</p>
                <h3 className="font-serif-editorial type-h2 text-bg-canvas">{activeStep.title}</h3>
                <p className="max-w-[65ch] type-body text-bg-canvas/90">{activeStep.expandedDetail}</p>
              </div>
              <div className="workflow-output">
                <div className="flex items-center gap-2 type-ui font-medium text-bg-canvas/85">
                  <FileCheck2 className="h-5 w-5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>Kết quả bàn giao</span>
                </div>
                <p className="font-serif-editorial type-h3 text-bg-canvas">{activeStep.deliverableOutput}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
