import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

type Plan = { name: string; price: number; description: string };

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: \`
  <nav><a class="brand" href="#">IRONREIGN</a><div class="nav-links"><a href="#floor">The floor</a><a href="#plans">Membership</a><a routerLink="/dashboard">Dashboard</a></div></nav>
  <main>
    <header class="hero">
      <iframe class="hero-video" src="https://www.youtube-nocookie.com/embed/VpPJcZi-iw0?autoplay=1&mute=1&controls=0&loop=1&playlist=VpPJcZi-iw0&playsinline=1&rel=0&modestbranding=1" title="Ronnie Coleman training motivation video" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="ronnie-photo" role="img" aria-label="Ronnie Coleman, eight-time Mr. Olympia champion"></div>
      <div class="hero-copy"><p class="eyebrow">IRONREIGN STRENGTH CLUB · INDORE</p><h1>BUILT<br><em>DIFFERENT.</em></h1><p class="lead">Strength is earned. Greatness is built.</p><div class="actions"><a class="btn" href="#plans">START YOUR TRANSFORMATION</a><a class="btn ghost" href="#floor">EXPLORE THE GYM</a></div></div>
      <span class="video-note">MUTE ON · TRAIN HARD</span>
    </header>
    <div class="ticker">HEAVY DUMBBELLS ◆ REAL COACHING ◆ NO SHORTCUTS ◆&nbsp; HEAVY DUMBBELLS ◆ REAL COACHING ◆ NO SHORTCUTS ◆</div>
    <section class="story"><p class="eyebrow">NO EXCUSES</p><h2>NOBODY IS<br> BORN THIS.</h2><p class="story-copy">Every plate you move is a vote for the body you want. We give you the iron, the coaching and a room full of people who refuse to coast.</p></section>
    <section id="floor" class="floor-section"><p class="eyebrow">TRAIN WITH INTENT</p><h2>EXPLORE THE GYM</h2><p class="section-hint">Swipe or scroll sideways to explore every training zone.</p>
      <div class="zones" tabindex="0" aria-label="Gym training zones. Scroll horizontally">
        <article><b>01</b><h3>DUMBBELL PIT</h3><p>Heavy pairs, flat benches and space to grind.</p></article>
        <article><b>02</b><h3>POWER CAGE</h3><p>Squat, bench and deadlift on platforms made to take it.</p></article>
        <article><b>03</b><h3>MACHINE HALL</h3><p>Plate-loaded stations for every angle of every muscle.</p></article>
        <article><b>04</b><h3>STRENGTH BAY</h3><p>Barbells, plates and room to push your limits.</p></article>
        <article><b>05</b><h3>RECOVERY ZONE</h3><p>Mobility, stretching and recovery after the work.</p></article>
      </div>
    </section>
    <section id="plans"><p class="eyebrow">CLAIM YOUR RANK</p><h2>MEMBERSHIP</h2><div class="plans"><article class="plan" *ngFor="let plan of plans" [class.featured]="plan.name === 'Forge'"><h3>{{plan.name}}</h3><strong>₹{{plan.price | number}}</strong><p>{{plan.description}}</p><button class="btn" (click)="selectedPlan=plan.name; showForm=true">JOIN {{plan.name | uppercase}}</button></article></div></section>
    <section class="join" *ngIf="showForm"><div class="form-card"><button class="close" (click)="showForm=false">✕</button><p class="eyebrow">YOUR NEXT CHAPTER</p><h2>START NOW.</h2><form (ngSubmit)="submitEnquiry()"><input name="name" [(ngModel)]="name" placeholder="Your name" required><input name="phone" [(ngModel)]="phone" placeholder="Phone number" type="tel" required><select name="plan" [(ngModel)]="selectedPlan"><option *ngFor="let p of plans" [value]="p.name">{{p.name}}</option></select><button class="btn" type="submit" [disabled]="sending">{{sending ? 'SENDING…' : 'SEND REQUEST'}}</button><p class="notice" *ngIf="message">{{message}}</p></form></div></section>
  </main>
  <footer><h2>LIFT.<br>OR LEAVE.</h2><a href="/dashboard">ADMIN DASHBOARD ↗</a><small class="photo-credit">Ronnie Coleman photo: <a href="https://commons.wikimedia.org/wiki/File:Ronnie_Coleman_8_x_Mr_Olympia_-_2009_-_3.png" target="_blank" rel="noopener">LocalFitness / Wikimedia Commons</a> · <a href="https://www.localfitness.com.au/" target="_blank" rel="noopener">Photo credit</a></small></footer>\`,
  styles: [\`
  :host{display:block;background:#080808;color:#f2f0ec;min-height:100vh;font-family:Barlow,Arial,sans-serif;overflow:hidden}
  nav{position:absolute;z-index:10;top:0;left:0;right:0;padding:22px 5vw;display:flex;justify-content:space-between;align-items:center;background:linear-gradient(#000e,transparent)}
  nav a{color:inherit;text-decoration:none;margin-left:22px;font-weight:700}.brand{font:900 28px 'Big Shoulders Display';margin:0;letter-spacing:1px}.nav-links{display:flex;align-items:center}
  .hero{min-height:700px;height:100svh;max-height:980px;position:relative;overflow:hidden;background:#080808;isolation:isolate}
  .hero-video{position:absolute;z-index:-3;inset:0;width:100%;height:100%;border:0;pointer-events:none;transform:scale(1.22);filter:grayscale(1) contrast(1.15)}
  .hero-shade{position:absolute;z-index:-2;inset:0;background:linear-gradient(90deg,#050505f2 0%,#050505bd 48%,#05050572 100%),linear-gradient(0deg,#050505 0%,transparent 45%,#05050565 100%)}
  .ronnie-photo{position:absolute;z-index:-1;right:4%;bottom:0;width:min(49%,650px);height:92%;background-image:url('https://commons.wikimedia.org/wiki/Special:FilePath/Ronnie_Coleman_8_x_Mr_Olympia_-_2009_-_3.png');background-position:center bottom;background-size:contain;background-repeat:no-repeat;opacity:.62;filter:grayscale(1) contrast(1.12);mask-image:linear-gradient(to bottom,#000 72%,transparent 100%)}
  .hero-copy{position:absolute;left:5vw;bottom:12%;z-index:2;max-width:780px}
  .eyebrow{color:#ff5a00;font-weight:900;letter-spacing:.2em;font-size:12px}
  h1,h2,h3{font-family:'Big Shoulders Display',Impact,sans-serif;font-weight:900;line-height:.88;margin:18px 0;text-transform:uppercase}
  h1{font-size:clamp(76px,12.5vw,174px);letter-spacing:-.045em}h1 em{font-style:normal;color:#ff5a00}
  .lead{font-size:clamp(17px,2vw,25px);margin:22px 0}.actions{display:flex;gap:12px;flex-wrap:wrap}
  .btn{border:0;background:#ff5a00;color:#090909;padding:14px 20px;font:900 18px 'Big Shoulders Display';text-decoration:none;cursor:pointer;display:inline-block}
  .ghost{background:#ffffff20;color:#fff;border:1px solid #ffffff35}.video-note{position:absolute;right:5vw;bottom:28px;color:#ffffff9c;font-size:10px;letter-spacing:.2em;font-weight:800}
  .ticker{background:#ff5a00;color:#050505;white-space:nowrap;overflow:hidden;padding:12px 0;font:900 28px 'Big Shoulders Display';letter-spacing:.04em}
  .story,.floor-section,#plans{padding:clamp(65px,9vw,110px) 5vw}.story h2,section h2,footer h2{font-size:clamp(64px,10vw,140px)}
  .story-copy{max-width:38ch;margin:28px 0 0 auto;font-size:clamp(17px,2vw,21px);color:#c3c3c3}
  .section-hint{color:#aaa;margin-top:-4px}.zones{display:flex;gap:12px;margin:34px -5vw 0;padding:0 5vw 22px;overflow-x:auto;overscroll-behavior-inline:contain;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:#ff5a00 #292929;-webkit-overflow-scrolling:touch}
  .zones article{flex:0 0 clamp(250px,31vw,390px);min-height:320px;padding:24px;display:flex;flex-direction:column;justify-content:flex-end;scroll-snap-align:start;background:linear-gradient(transparent,#000),radial-gradient(circle at 70% 25%,#ff5a0070,transparent 55%),#202124;border:1px solid #ffffff20}
  .zones b{font:900 82px 'Big Shoulders Display';color:#ffffff25}.zones h3{font-size:44px}.zones p,.plan p{color:#b8b8b8}
  .plans{display:grid;gap:10px;margin-top:34px}.plan{padding:28px;background:linear-gradient(110deg,#373a40,#141517);display:grid;grid-template-columns:1fr auto;gap:12px 20px;align-items:end}
  .plan h3{font-size:clamp(42px,6vw,78px)}.plan strong{font:900 38px 'Big Shoulders Display'}.plan p{grid-column:1/-1}.plan.featured{background:#ff5a00;color:#000}.plan.featured p{color:#24150d}
  .join{padding:0 5vw 75px}.form-card{max-width:520px;padding:28px;background:#17181a;border-top:5px solid #ff5a00;position:relative}.form-card h2{font-size:64px}
  .form-card input,.form-card select{display:block;width:100%;padding:14px;margin:10px 0;background:#050505;border:1px solid #555;color:#fff}.close{position:absolute;right:20px;top:20px;background:none;border:0;color:#fff;font-size:22px}
  footer{padding:65px 5vw;color:#aaa;border-top:1px solid #333;position:relative}footer a{color:#ff5a00}.photo-credit{display:block;margin-top:26px;font-size:11px;color:#777}
  @media(max-width:700px){nav{padding:16px 5vw}.brand{font-size:24px}.nav-links a{margin-left:12px;font-size:12px}.hero{min-height:690px;height:94svh}.hero-video{transform:scale(1.8);opacity:.72}.hero-shade{background:linear-gradient(90deg,#050505e8,#0505058c),linear-gradient(0deg,#050505 0%,transparent 70%)}.ronnie-photo{right:-7%;width:83%;height:70%;opacity:.4}.hero-copy{left:5vw;right:5vw;bottom:9%}h1{font-size:clamp(68px,16vw,112px);line-height:.86}.lead{max-width:28ch}.actions{gap:9px}.actions .btn{width:100%;text-align:center}.video-note{bottom:18px;right:5vw}.ticker{font-size:23px}.zones article{flex-basis:82vw;min-height:270px}.plan{grid-template-columns:1fr}.plan strong{grid-row:2}.plan p{grid-column:1}.story-copy{margin-left:0}.story h2,section h2,footer h2{font-size:clamp(60px,15vw,100px)}}
  @media(prefers-reduced-motion:reduce){.hero-video{display:none}}
  \`]
})
export class HomeComponent {
  plans: Plan[] = [
    { name: 'Iron', price: 1499, description: 'Full floor access, any hour we are open.' },
    { name: 'Forge', price: 2999, description: 'Floor access, a written programme and monthly coach review.' },
    { name: 'Reign', price: 5999, description: 'One-to-one coaching, nutrition guidance and weekly check-ins.' }
  ];
  name = ''; phone = ''; selectedPlan = 'Forge'; showForm = false; sending = false; message = '';
  submitEnquiry(): void {
    this.sending = true;
    this.message = 'Enquiry API connection will be enabled with the Spring Boot backend.';
    this.sending = false;
  }
}
