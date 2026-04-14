import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { Button } from './Button';

interface NavControlsProps {
  onNext: () => void;
  onPrev: () => void;
  onFlip: () => void;
  canPrev: boolean;
  canNext: boolean;
}

export function NavControls({ onNext, onPrev, onFlip, canPrev, canNext }: NavControlsProps) {
  return (
    <div className="flex items-center justify-between w-full max-w-2xl mt-8 gap-4 px-4">
      <Button variant="secondary" onClick={onPrev} disabled={!canPrev} size="lg">
        <ChevronLeft size={24} />
      </Button>

      <Button onClick={onFlip} size="lg" className="flex-1 max-w-[200px] font-bold tracking-wide">
        GIRAR
      </Button>

      <Button variant="secondary" onClick={onNext} disabled={!canNext} size="lg">
        {canNext ? <ChevronRight size={24} /> : <RotateCcw size={24} />}
      </Button>
    </div>
  );
}
