import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Star, Info } from 'lucide-react';
import { HandDrawnCard } from './HandDrawnCard';
import { HandDrawnButton, wobblySm, wobblyMd } from './HandDrawnButton';
import { ScribbleArrow, ScribbleStar } from './Decoration';

export interface CatData {
  id: number;
  name: string;
  breed: string;
  img: string;
  rotate: number;
  age: string;
  gender: '남아' | '여아';
  personality: string[];
  description: string;
  favoriteToy: string;
}

interface CatDetailModalProps {
  cat: CatData;
  isOpen: boolean;
  onClose: () => void;
}

export const CatDetailModal: React.FC<CatDetailModalProps> = ({ cat, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-white/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
              className="w-full max-w-4xl pointer-events-auto max-h-[90vh] overflow-y-auto overflow-x-hidden p-2"
              // Adding padding here so shadows don't get clipped on scroll
            >
              <HandDrawnCard 
                decoration="tape" 
                rotation={0} 
                className="relative bg-white"
                wobblySize="md"
              >
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white border-2 border-pencil-black flex items-center justify-center hover:bg-marker-red hover:text-white transition-colors"
                  style={{ borderRadius: wobblySm }}
                >
                  <X strokeWidth={3} className="w-6 h-6" />
                </button>

                <div className="grid md:grid-cols-2 gap-8 p-4 md:p-8">
                  {/* Left Column: Image */}
                  <div className="relative">
                    <div 
                      className="aspect-[4/5] overflow-hidden bg-white border-[3px] border-pencil-black shadow-hard"
                      style={{ borderRadius: wobblyMd }}
                    >
                      <img 
                        src={cat.img} 
                        alt={cat.name} 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Decorative Post-it */}
                    <div 
                      className="absolute -bottom-4 -right-4 bg-postit-yellow p-4 border-[3px] border-pencil-black shadow-hard rotate-3"
                      style={{ borderRadius: "5px 15px 5px 15px" }}
                    >
                      <p className="font-hand-heading text-xl text-pencil-black flex items-center gap-2">
                        <Heart className="w-5 h-5 text-marker-red fill-marker-red" strokeWidth={2} />
                        입양 대기중!
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Details */}
                  <div className="flex flex-col justify-center space-y-8 relative py-4">
                     <ScribbleStar className="absolute top-0 right-10 w-12 h-12 text-pen-blue opacity-50 rotate-12" />
                    
                    <div>
                      <div className="flex items-end gap-4 mb-2">
                        <h2 className="text-5xl font-hand-heading text-pencil-black">{cat.name}</h2>
                        <span className="text-2xl font-hand-heading text-pen-blue border-b-2 border-dotted border-pen-blue pb-1 mb-1">
                          {cat.breed}
                        </span>
                      </div>
                      
                      <div className="flex gap-3 text-lg font-hand-body text-pencil-black/70">
                        <span>나이: {cat.age}</span>
                        <span>•</span>
                        <span>성별: {cat.gender}</span>
                      </div>
                    </div>

                    <p className="text-2xl font-hand-body text-pencil-black leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="space-y-4">
                      <h4 className="text-xl font-hand-heading text-pencil-black flex items-center gap-2">
                        <Info className="w-5 h-5" strokeWidth={2} /> 성격 및 특징
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cat.personality.map((trait, i) => (
                           <span 
                            key={i} 
                            className="px-4 py-1 border-[2px] border-pencil-black text-pencil-black font-hand-body text-lg"
                            style={{ 
                              borderRadius: wobblySm,
                              transform: `rotate(${i % 2 === 0 ? 1 : -1}deg)` 
                            }}
                          >
                            #{trait}
                          </span>
                        ))}
                      </div>
                    </div>

                     <div className="bg-paper-muted/50 p-4 border-[2px] border-pencil-black/30 border-dashed rounded-lg">
                       <p className="font-hand-body text-xl text-pencil-black/80">
                         <strong>가장 좋아하는 장난감:</strong> {cat.favoriteToy}
                       </p>
                     </div>

                    <div className="pt-4 flex gap-4">
                      <HandDrawnButton size="lg" className="flex-1">
                        입양 신청하기
                      </HandDrawnButton>
                    </div>
                  </div>
                </div>
              </HandDrawnCard>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
