# Lottie Animation Examples for Your Portfolio

## 🎨 How to Add Lottie Animations to Your Background

### 1. **Basic Usage with URL**
```tsx
<AnimatedBackground
  lottieAnimation={{
    url: 'https://assets2.lottiefiles.com/packages/lf20_4kx2q32n.json',
    opacity: 0.05,
    speed: 0.5
  }}
>
  <YourContent />
</AnimatedBackground>
```

### 2. **Using Local JSON File**
```tsx
// Place your .json file in the public folder
<AnimatedBackground
  lottieAnimation={{
    url: '/animations/developer-animation.json',
    opacity: 0.08,
    speed: 1
  }}
>
  <YourContent />
</AnimatedBackground>
```

### 3. **Different Animation Types**

#### **Floating Particles (Subtle)**
```tsx
lottieAnimation={{
  url: 'https://assets2.lottiefiles.com/packages/lf20_4kx2q32n.json',
  opacity: 0.03,
  speed: 0.3
}}
```

#### **Geometric Shapes**
```tsx
lottieAnimation={{
  url: 'https://assets5.lottiefiles.com/packages/lf20_5ng8yqvl.json',
  opacity: 0.04,
  speed: 0.8
}}
```

#### **Code/Theming Animation**
```tsx
lottieAnimation={{
  url: 'https://assets1.lottiefiles.com/packages/lf20_w51pcehl.json',
  opacity: 0.06,
  speed: 1
}}
```

#### **Abstract Waves**
```tsx
lottieAnimation={{
  url: 'https://assets3.lottiefiles.com/packages/lf20_jrp6g7tj.json',
  opacity: 0.05,
  speed: 0.5
}}
```

## 🌟 Popular Lottie Animation Sources

### **Free Animation Websites:**
1. **LottieFiles** - https://lottiefiles.com/featured
   - Search for "particles", "geometric", "abstract"
   - Free downloads available

2. **Icons8 Lotties** - https://icons8.com/lotties
   - Professional animations
   - Developer-friendly themes

3. **Airbnb Lottie** - https://airbnb.io/lottie/
   - High-quality animations
   - Great for backgrounds

### **Recommended Animations for Developer Portfolios:**

#### **Subtle Backgrounds:**
- Floating particles
- Geometric patterns
- Wave animations
- Code-themed animations

#### **Interactive Elements:**
- Hover animations
- Loading states
- Success animations

## 📁 **Using Your Local Files**

### **Rocket Animation on Projects Page**
```tsx
// Your rocket.json is now live on Projects page!
<AnimatedBackground
  variant="minimal"
  lottieAnimation={{
    url: '/rocket.json',
    opacity: 0.03,
    speed: 0.8
  }}
>
  <ProjectsContent />
</AnimatedBackground>
```

### **Add More Local Animations**
```tsx
// Place any .json files in your public folder
<AnimatedBackground
  lottieAnimation={{
    url: '/code-animation.json',
    opacity: 0.04,
    speed: 1
  }}
>
  <HomeContent />
</AnimatedBackground>
```

## 📝 Implementation Examples

### **Home Page - Floating Particles**
```tsx
// In src/app/page.tsx
<AnimatedBackground
  variant="default"
  lottieAnimation={{
    url: 'https://assets2.lottiefiles.com/packages/lf20_4kx2q32n.json',
    opacity: 0.03,
    speed: 0.5
  }}
>
  {/* Your home page content */}
</AnimatedBackground>
```

### **Projects Page - Geometric Animation**
```tsx
// In src/app/projects/page.tsx
<AnimatedBackground
  variant="minimal"
  lottieAnimation={{
    url: 'https://assets5.lottiefiles.com/packages/lf20_5ng8yqvl.json',
    opacity: 0.04,
    speed: 0.8
  }}
>
  {/* Your projects content */}
</AnimatedBackground>
```

### **CV Page - Professional Animation**
```tsx
// In src/app/cv/page.tsx
<AnimatedBackground
  variant="dense"
  lottieAnimation={{
    url: 'https://assets1.lottiefiles.com/packages/lf20_w51pcehl.json',
    opacity: 0.05,
    speed: 1
  }}
>
  {/* Your CV content */}
</AnimatedBackground>
```

## ⚙️ Configuration Options

### **LottieAnimation Props:**
```typescript
interface LottieAnimation {
  data?: any;           // Inline animation data
  url?: string;         // URL to JSON file
  opacity?: number;     // 0.01 - 0.1 (very subtle)
  speed?: number;       // 0.1 - 2.0 (animation speed)
}
```

### **Best Practices:**
- **Opacity**: Keep between 0.01 - 0.1 for subtle backgrounds
- **Speed**: 0.3 - 1.0 for smooth, non-distracting animations
- **File Size**: Choose lightweight animations (< 100KB)
- **Theme**: Match animation colors with your site's theme

## 🎯 Quick Start Guide

1. **Find Animation**: Visit lottiefiles.com and search for background animations
2. **Download**: Get the .json file or copy the URL
3. **Add to Component**: Use the `lottieAnimation` prop in `AnimatedBackground`
4. **Adjust Settings**: Fine-tune opacity and speed for your needs
5. **Test**: Check performance and visual impact

## 🚀 Advanced Usage

### **Conditional Animations**
```tsx
<AnimatedBackground
  lottieAnimation={isDarkMode ? darkAnimation : lightAnimation}
>
  <Content />
</AnimatedBackground>
```

### **Dynamic Loading**
```tsx
const [animationUrl, setAnimationUrl] = useState('');

useEffect(() => {
  // Load different animations based on page/route
  setAnimationUrl('/animations/' + currentPage + '.json');
}, [currentPage]);
```

### **Performance Optimization**
```tsx
// Only load animation on desktop
<AnimatedBackground
  lottieAnimation={isDesktop ? animationConfig : undefined}
>
  <Content />
</AnimatedBackground>
```

## 📱 Mobile Considerations

- **Reduce Opacity**: Use lower opacity on mobile (0.01 - 0.03)
- **Simpler Animations**: Choose less complex animations for mobile
- **Conditional Loading**: Disable on slow connections

## 🎨 Customization Tips

1. **Match Your Brand**: Choose animations that complement your color scheme
2. **Test Performance**: Monitor frame rates and loading times
3. **Accessibility**: Ensure animations don't cause motion sickness
4. **Progressive Enhancement**: Gracefully fallback without animations

---

**Happy animating! 🎨✨**