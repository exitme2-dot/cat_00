/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cat, 
  Mail, 
  Instagram, 
  Twitter, 
  Facebook, 
  Menu, 
  X, 
  ChevronRight, 
  Heart, 
  Info, 
  MessageSquare,
  Send,
  Star,
  Zap,
  Smile
} from 'lucide-react';
import { HandDrawnButton, wobbly, wobblyMd, wobblySm } from './components/HandDrawnButton';
import { HandDrawnCard } from './components/HandDrawnCard';
import { HandDrawnInput } from './components/HandDrawnInput';
import { ScribbleArrow, ScribbleSquiggle, ScribbleCircle } from './components/Decoration';
import { CatDetailModal, CatData } from './components/CatDetailModal';

const CATS_DATA: CatData[] = [
  { id: 1, name: '치즈', breed: '코리안 숏헤어', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600', rotate: -2, age: '2살', gender: '남아', personality: ['활발함', '장난꾸러기', '식탐대마왕'], description: '빛나는 오렌지색 털을 가진 치즈는 언제나 에너지가 넘쳐요! 사람을 매우 좋아해서 처음 보는 사람에게도 골골송을 불러준답니다. 꾹꾹이의 달인이에요.', favoriteToy: '깃털 낚시대' },
  { id: 2, name: '구름', breed: '페르시안', img: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&q=80&w=600', rotate: 1, age: '4살', gender: '여아', personality: ['도도함', '얌전함', '낮잠요정'], description: '솜사탕처럼 부드럽고 풍성한 하얀 털이 매력적인 구름이에요. 평소에는 창밖을 구경하는 것을 즐기고, 조용히 다가와 곁에 머무는 걸 좋아해요. 우아한 발걸음이 특징이죠!', favoriteToy: '캣닢 인형' },
  { id: 3, name: '까망', breed: '러시안 블루 혼혈', img: 'https://images.unsplash.com/photo-1494256997604-768d1f608cdc?auto=format&fit=crop&q=80&w=600', rotate: -1, age: '1살', gender: '남아', personality: ['호기심천국', '수다쟁이', '애교쟁이'], description: '윤기 흐르는 짙은 회색 털을 가진 까망이는 세상 모든 것이 궁금한 아기 고양이랍니다. "야옹~" 하며 대답도 잘하고 졸졸 따라다니는 개냥이의 정석을 보여줘요.', favoriteToy: '레이저 포인터' },
  { id: 4, name: '모찌', breed: '스코티시 폴드', img: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600', rotate: 2, age: '3살', gender: '여아', personality: ['느긋함', '순둥이', '먹보'], description: '접힌 귀와 찹쌀떡 같은 둥근 얼굴이 너무 매력적인 모찌예요. 화내는 법을 모르는 순둥이 천사랍니다. 맛있는 간식 하나면 금세 친구가 될 수 있어요!', favoriteToy: '양모공' },
  { id: 5, name: '초코', breed: '샴', img: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=600', rotate: -2, age: '2.5살', gender: '남아', personality: ['똑똑함', '관종코스프레', '집사바라기'], description: '푸른 눈동자가 매력적인 초코는 눈치가 빠르고 똑똑해요! 집사가 무엇을 하는지 항상 관찰하고, 칭찬받는 것을 너무너무 좋아한답니다.', favoriteToy: '퍼즐 장난감' },
  { id: 6, name: '라떼', breed: '먼치킨', img: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&q=80&w=600', rotate: 1, age: '1.5살', gender: '여아', personality: ['귀염뽀짝', '날쌘돌이', '숨기대장'], description: '짧은 다리로 총총총 뛰어다니는 모습이 심쿵 유발포인트인 라떼예요. 다리는 짧지만 점프력은 반전! 좁은 곳에 숨어서 까꿍놀이 하는 걸 제일 좋아해요.', favoriteToy: '터널 장난감' },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selectedCat, setSelectedCat] = useState<CatData | null>(null);

  const navItems = [
    { name: '홈', href: '#home' },
    { name: '고양이들', href: '#gallery' },
    { name: '정보', href: '#about' },
    { name: '문의하기', href: '#contact' },
  ];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen selection:bg-marker-red/20 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-4 left-4 right-4 z-50">
        <div 
          className="max-w-5xl mx-auto px-6 bg-white border-[3px] border-pencil-black shadow-hard flex justify-between items-center h-16"
          style={{ borderRadius: wobblySm }}
        >
          <div className="flex items-center gap-2">
            <Cat className="w-8 h-8 text-pen-blue" strokeWidth={3} />
            <span className="text-2xl font-hand-heading tracking-tight text-pencil-black">Cat Paradise!</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-lg font-hand-body text-pencil-black hover:text-marker-red transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-marker-red transition-all group-hover:w-full border-b border-dashed border-marker-red"></span>
              </a>
            ))}
            <HandDrawnButton size="sm">
              입양하기
            </HandDrawnButton>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-pencil-black p-2">
              {isMenuOpen ? <X strokeWidth={3} /> : <Menu strokeWidth={3} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden mt-2 bg-white border-[3px] border-pencil-black shadow-hard p-6 space-y-4 mx-auto max-w-sm"
              style={{ borderRadius: wobblyMd }}
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-xl font-hand-heading text-pencil-black hover:text-marker-red"
                >
                  {item.name}
                </a>
              ))}
              <HandDrawnButton variant="pencil" className="w-full">
                입양하기
              </HandDrawnButton>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-20 px-6 relative">
        {/* Scribbled Decorations */}
        <div className="absolute top-32 right-[10%] hidden md:block animate-bounce">
          <Star className="w-12 h-12 text-postit-yellow fill-postit-yellow -rotate-12" strokeWidth={2} />
        </div>
        <div className="absolute bottom-20 left-[5%] hidden md:block rotate-12">
          <Smile className="w-16 h-16 text-pen-blue opacity-20" strokeWidth={2} />
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, rotate: -2 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="text-marker-red font-hand-heading italic text-2xl mb-2 block -rotate-2">Welcome to our sketchbook!</span>
            <h1 className="text-6xl md:text-7xl font-hand-heading leading-[0.85] text-pencil-black mb-8">
              고양이와 함께 <br />
              <span className="text-pen-blue inline-block rotate-1">낙서같은 일상!</span>
            </h1>
            <p className="text-2xl text-pencil-black/80 mb-10 max-w-md leading-tight font-hand-body">
              세상의 모든 고양이들이 사랑받는 공간, 캣 파라다이스! 
              우리는 고양이의 행복과 집사님들의 즐거운 반려 생활을 응원해요. 냥냥!
            </p>
            <div className="flex flex-wrap gap-6 relative">
              <HandDrawnButton 
                size="lg" 
                className="group"
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              >
                둘러보기 <ChevronRight className="inline w-6 h-6 group-hover:translate-x-2 transition-transform" strokeWidth={3} />
              </HandDrawnButton>
              
              {/* Hand-drawn Arrow (SVG) */}
              <ScribbleArrow className="hidden md:block absolute -right-24 top-0 rotate-12" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div 
              className="aspect-[4/5] bg-white border-[3px] border-pencil-black shadow-hard-lg overflow-hidden p-3"
              style={{ borderRadius: wobblyMd }}
            >
              <img 
                src="https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=800" 
                alt="Cute Cat" 
                className="w-full h-full object-cover"
                style={{ borderRadius: "15px 45px 15px 45px" }}
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Sticky Note Tag */}
            <div 
              className="absolute -bottom-6 -left-6 bg-postit-yellow p-6 border-[3px] border-pencil-black shadow-hard -rotate-6 flex items-center gap-4"
              style={{ borderRadius: "5px 15px 5px 15px" }}
            >
              <div className="w-12 h-12 bg-pencil-black rounded-full flex items-center justify-center">
                <Heart className="text-white fill-marker-red" strokeWidth={3} />
              </div>
              <div>
                <p className="font-hand-heading text-2xl text-pencil-black">1,200+</p>
                <p className="text-lg font-hand-body text-pencil-black/60">행복한 냥이들</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 relative overflow-hidden">
        {/* Paper Texture Overlay for Section */}
        <div className="absolute inset-0 bg-paper-muted/30 -z-10 skew-y-1"></div>
        
        {/* Decorative Scribbles */}
        <ScribbleCircle className="absolute top-20 -left-10 text-marker-red w-40 h-40" />
        <ScribbleSquiggle className="absolute bottom-40 -right-10 text-pen-blue w-60 h-20 rotate-90" />

        <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 relative">
              <h2 className="text-5xl md:text-6xl font-hand-heading text-pencil-black mb-4 rotate-1 inline-block relative">
                우리의 친구들!
                <svg className="absolute -bottom-4 left-0 w-full h-4 text-marker-red opacity-40" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <path d="M0 10C50 0 150 20 200 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </h2>
              <p className="text-2xl font-hand-body text-pencil-black/70 max-w-2xl mx-auto mt-10">
                캣 파라다이스에서 만날 수 있는 사랑스러운 고양이들을 소개해요. 
                다들 너무 귀엽죠?
              </p>
            </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {CATS_DATA.map((cat) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -10, rotate: 0 }}
                initial={{ rotate: cat.rotate }}
                className="relative"
              >
                <HandDrawnCard decoration="tape" className="h-full">
                  <div className="aspect-square overflow-hidden mb-6" style={{ borderRadius: wobblySm }}>
                    <img 
                      src={cat.img} 
                      alt={cat.name} 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-3xl font-hand-heading text-pencil-black">{cat.name}</h3>
                      <span className="text-sm border-2 border-pen-blue text-pen-blue px-3 py-1 font-hand-heading rotate-3" style={{ borderRadius: wobblySm }}>{cat.breed}</span>
                    </div>
                    <p className="text-xl font-hand-body text-pencil-black/60">사랑스러운 성격을 가진 친구예요!</p>
                    <HandDrawnButton 
                      variant="secondary" 
                      className="w-full"
                      onClick={() => setSelectedCat(cat)}
                    >
                      자세히 보기
                    </HandDrawnButton>
                  </div>
                </HandDrawnCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <HandDrawnCard variant="yellow" decoration="thumbtack" rotation={-1} wobblySize="lg" className="p-12 md:p-20">
            <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-hand-heading mb-10 text-pencil-black">고양이를 위한 <br />최고의 낙서장!</h2>
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-white border-[3px] border-pencil-black shadow-hard flex items-center justify-center shrink-0 -rotate-6" style={{ borderRadius: wobblySm }}>
                      <Heart className="w-8 h-8 text-marker-red fill-marker-red" strokeWidth={3} />
                    </div>
                    <div>
                      <h4 className="font-hand-heading text-2xl mb-2">사랑 가득한 케어</h4>
                      <p className="text-xl font-hand-body text-pencil-black/70 leading-tight">전문적인 지식을 가진 스태프들이 고양이들을 정성껏 돌봐요.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-white border-[3px] border-pencil-black shadow-hard flex items-center justify-center shrink-0 rotate-3" style={{ borderRadius: wobblySm }}>
                      <Zap className="w-8 h-8 text-pen-blue" strokeWidth={3} />
                    </div>
                    <div>
                      <h4 className="font-hand-heading text-2xl mb-2">올바른 정보 제공</h4>
                      <p className="text-xl font-hand-body text-pencil-black/70 leading-tight">초보 집사님들을 위한 다양한 가이드와 팁을 공유해요.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden md:block relative">
                <div 
                  className="aspect-square bg-white border-[3px] border-pencil-black shadow-hard p-3 rotate-6 hover:rotate-0 transition-transform duration-500"
                  style={{ borderRadius: wobblyMd }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&q=80&w=800" 
                    alt="Cat playing" 
                    className="w-full h-full object-cover"
                    style={{ borderRadius: wobblySm }}
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Scribble squiggle */}
                <ScribbleSquiggle className="absolute -bottom-10 -right-10 text-pen-blue" />
              </div>
            </div>
          </HandDrawnCard>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div className="relative">
              <h2 className="text-6xl font-hand-heading text-pencil-black mb-8 -rotate-1 relative inline-block">
                문의하기!
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-pen-blue opacity-40" viewBox="0 0 150 15" preserveAspectRatio="none">
                  <path d="M0 5C30 15 120 0 150 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </h2>
              <p className="text-2xl font-hand-body text-pencil-black/70 mb-12 leading-tight">
                궁금한 점이 있으신가요? 고양이 입양, 케어, 혹은 제휴 문의 등 무엇이든 편하게 남겨주세요. 
                최대한 빠르게 답변해 드릴게요! 냥!
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white border-[3px] border-pencil-black shadow-hard flex items-center justify-center group-hover:rotate-12 transition-transform" style={{ borderRadius: wobblySm }}>
                    <Mail className="w-6 h-6 text-pencil-black" strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-sm font-hand-heading text-marker-red uppercase tracking-widest">Email Us</p>
                    <p className="text-2xl font-hand-body text-pencil-black">hello@catparadise.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white border-[3px] border-pencil-black shadow-hard flex items-center justify-center group-hover:-rotate-12 transition-transform" style={{ borderRadius: wobblySm }}>
                    <MessageSquare className="w-6 h-6 text-pencil-black" strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-sm font-hand-heading text-pen-blue uppercase tracking-widest">Visit Us</p>
                    <p className="text-2xl font-hand-body text-pencil-black">서울특별시 강남구 고양이길 123</p>
                  </div>
                </div>
              </div>
            </div>

            <HandDrawnCard rotation={1} className="p-10">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <HandDrawnInput label="이름" placeholder="홍길동" />
                  <HandDrawnInput label="연락처" placeholder="010-0000-0000" />
                </div>
                <HandDrawnInput label="이메일" type="email" placeholder="example@email.com" />
                <HandDrawnInput label="문의 내용" isTextArea rows={4} placeholder="문의하실 내용을 입력해주세요." />
                <HandDrawnButton variant="pencil" className="w-full py-5">
                  메시지 보내기!
                </HandDrawnButton>
              </form>
            </HandDrawnCard>
          </div>
        </div>
      </section>

      {/* Footer & Newsletter */}
      <footer className="bg-pencil-black text-white pt-24 pb-12 relative">
        {/* Wavy top border (SVG) */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 fill-paper-bg">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V120c67.81-23.09,144.29-30.52,214.34-12.03C257.6,113.8,291,101.4,321.39,56.44Z"></path>
          </svg>
        </div>

        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <Cat className="w-10 h-10 text-postit-yellow" strokeWidth={3} />
                <span className="text-4xl font-hand-heading tracking-tight">Cat Paradise!</span>
              </div>
              <p className="text-2xl font-hand-body text-white/60 max-w-sm mb-10 leading-tight">
                모든 고양이가 행복한 세상을 꿈꿔요. 
                우리의 낙서같은 여정에 함께 해주셔서 고마워요!
              </p>
              <div className="flex gap-6">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white/10 border-2 border-white/20 flex items-center justify-center hover:bg-marker-red hover:border-marker-red transition-all rotate-3 hover:rotate-0" style={{ borderRadius: wobblySm }}>
                    <Icon className="w-6 h-6" strokeWidth={3} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-hand-heading text-2xl mb-8 text-postit-yellow">Quick Links</h4>
              <ul className="space-y-4 text-xl font-hand-body text-white/60">
                {navItems.map(item => (
                  <li key={item.name}><a href={item.href} className="hover:text-white hover:line-through transition-all">{item.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-hand-heading text-2xl mb-8 text-marker-red">Newsletter</h4>
              <p className="text-xl font-hand-body text-white/60 mb-8 leading-tight">
                새로운 소식과 고양이 팁을 받아보세요!
              </p>
              <form onSubmit={handleNewsletter} className="relative">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일 주소" 
                  className="w-full bg-white/10 border-[3px] border-white/20 px-4 py-4 text-xl font-hand-body focus:outline-none focus:border-marker-red transition-all text-white placeholder:text-white/40"
                  style={{ borderRadius: wobblySm }}
                  required
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 bg-marker-red px-4 rounded-xl hover:bg-white hover:text-marker-red transition-all cursor-pointer flex items-center justify-center"
                  style={{ borderRadius: "5px 15px 5px 15px" }}
                >
                  <Send className="w-6 h-6" strokeWidth={3} />
                </button>
              </form>
              <AnimatePresence>
                {subscribed && (
                  <motion.p 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-lg font-hand-heading text-postit-yellow mt-4"
                  >
                    구독 완료! 🐾 고마워요!
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-xl font-hand-body text-white/30">
              &copy; 2026 Cat Paradise. Scribbled with love.
            </p>
            <div className="flex gap-10 text-xl font-hand-body text-white/30">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cat Detail Modal */}
      {selectedCat && (
        <CatDetailModal 
          cat={selectedCat} 
          isOpen={!!selectedCat} 
          onClose={() => setSelectedCat(null)} 
        />
      )}
    </div>
  );
}

