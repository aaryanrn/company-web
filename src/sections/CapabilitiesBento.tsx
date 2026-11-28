import { useState } from 'react';
import { Check } from 'lucide-react';
import { siteContent, type CapabilityItem } from '../data/siteContent';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { BentoCard } from '../components/ui/BentoCard';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { CapabilityVisual } from '../components/visuals/CapabilityVisuals';

export interface CapabilitiesBentoProps {
  onSelectCapabilityInquiry: (interestValue: string) => void;
}

export function CapabilitiesBento({ onSelectCapabilityInquiry }: CapabilitiesBentoProps) {
  const [selectedCapability, setSelectedCapability] = useState<CapabilityItem | null>(null);

  const handleInquire = (capabilityTitle: string): void => {
    setSelectedCapability(null);
    onSelectCapabilityInquiry(capabilityTitle);
  };

  return (
    <section id="capabilities" className="bg-white py-24 md:py-36">
      <Container variant="bento">
        <div className="mx-auto max-w-[1120px]">
          <SectionHeader
            eyebrow={siteContent.capabilities.eyebrow}
            headline={siteContent.capabilities.headline}
            subheadline={siteContent.capabilities.subheadline}
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {siteContent.capabilities.items.map((item, idx) => (
            <BentoCard
              key={item.id}
              eyebrow={item.eyebrow}
              title={item.title}
              summary={item.summary}
              span={item.span}
              delay={idx * 0.05}
              visual={<CapabilityVisual visualKey={item.visualKey} />}
              onSelect={() => setSelectedCapability(item)}
            />
          ))}
        </div>
      </Container>

      <Modal
        isOpen={selectedCapability !== null}
        onClose={() => setSelectedCapability(null)}
        eyebrow={selectedCapability?.eyebrow}
        title={selectedCapability?.title ?? ''}
      >
        {selectedCapability && (
          <div className="space-y-4">
            <p className="text-[15px] leading-[1.5] text-[#6E6E73]">
              {selectedCapability.summary}
            </p>

            <div className="rounded-[14px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] px-4 py-3">
              <p className="text-[12px] font-medium text-[#6E6E73]">Typical Timeline</p>
              <p className="mt-0.5 text-[15px] font-semibold text-[#1D1D1F] tabular-metric">
                {selectedCapability.timeline}
              </p>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.01em] text-[#1D1D1F]">
                Concrete Deliverables
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedCapability.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#1D1D1F]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.01em] text-[#1D1D1F]">
                Core Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedCapability.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[rgba(0,0,0,0.08)] bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <p className="border-t border-[rgba(0,0,0,0.08)] pt-3 text-[13px] leading-[1.45] text-[#6E6E73]">
              {selectedCapability.outcomeNote}
            </p>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <Button variant="secondary" size="md" onClick={() => setSelectedCapability(null)}>
                Close
              </Button>
              <Button
                href="#contact"
                variant="primary"
                size="md"
                onClick={() => handleInquire(selectedCapability.title)}
              >
                Discuss this capability
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
