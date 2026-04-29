import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

type Option = {
  id: string | number;
  label: string;
  description?: string;
};

type DropdownProps = {
  options: Option[];
  selected?: string;
  placeholder?: string;
  onSelect: (option: Option) => void;
  className?: string;
  disabled?: boolean;
};

export const Dropdown = ({
  options,
  selected,
  placeholder = 'Select an option',
  onSelect,
  className,
  disabled = false,
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(opt => opt.label === selected);

  const handleSelect = (option: Option) => {
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className={cn('relative', className)}>
      {/* Dropdown Button */}
      <motion.button
        whileHover={disabled ? {} : { scale: 1.01 }}
        whileTap={disabled ? {} : { scale: 0.99 }}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'w-full px-6 py-4 rounded-xl border transition-all duration-300',
          'bg-black border-[#1a1a1a] text-white text-sm',
          'hover:bg-[#2a2a2a] hover:text-white',
          'flex items-center justify-between group',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <span className="font-medium text-sm">{selectedOption?.label || placeholder}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute w-full mt-2 rounded-xl border overflow-hidden shadow-2xl bg-black border-[#1a1a1a] z-50"
          >
            {options.map((option, index) => (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => handleSelect(option)}
                className={cn(
                  'w-full px-4 py-3 text-left transition-colors duration-200 text-sm',
                  'hover:bg-[#2a2a2a] hover:text-white text-white',
                  'flex items-center justify-between group',
                  index !== options.length - 1 && 'border-b border-[#1a1a1a]'
                )}
              >
                <div>
                  <div className="font-medium text-sm">{option.label}</div>
                  {option.description && (
                    <div className="text-xs text-gray-400 group-hover:text-gray-300">
                      {option.description}
                    </div>
                  )}
                </div>
                {selected === option.label && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="w-5 h-5" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;

