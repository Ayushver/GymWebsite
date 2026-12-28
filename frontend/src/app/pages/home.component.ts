import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

type Plan = { name: string; price: number; description: string };

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <nav><a class="brand" href="#">IRONREIGN</a><div><a href="#floor">The floor</a><a href="#plans">Membership</a><a routerLink="/dashboard">Dashboard</a></div></nav>
  <main>
    <header class="hero">
      <div class="hero-art" aria-hidden="true"><div class="athlete">IRON</div><div class="weight">70 KG</div></div>
      <div class="hero-copy"><p class="eyebrow">IRONREIGN STRENGTH CLUB · INDORE</p><h1>BUILT<br><em>DIFFERENT.</em></h1><p class="lead">Strength is earned. Greatness is built.</p><div class="actions"><a class="btn" href="#plans">START YOUR TRANSFORMATION</a><a class="btn ghost" href="#floor">EXPLORE THE GYM</a></div></div>
    </header>
    <div class="ticker">HEAVY DUMBBELLS ◆ REAL COACHING ◆ NO SHORTCUTS ◆&nbsp; HEAVY DUMBBELLS ◆ REAL COACHING ◆ NO SHORTCUTS ◆</div>
    <section class="story"><p class="eyebrow">NO EXCUSES</p><h2>NOBODY IS<br> BORN THIS.</h2><p class="story-copy">Every plate you move is a vote for the body you want. We give you the iron, the coaching and a room full of people who refuse to coast.</p></section>
    <section id="floor"><p class="eyebrow">TRAIN WITH INTENT</p><h2>THE FLOOR</h2><div class="zones"><article><b>01</b><h3>DUMBBELL PIT</h3><p>Heavy pairs, flat benches and space to grind.</p></article><article><b>02</b><h3>POWER CAGE</h3><p>Squat, bench and deadlift on platforms made to take it.</p></article><article><b>03</b><h3>MACHINE HALL</h3><p>Plate-loaded stations for every angle of every muscle.</p></article></div></section>
    <section id="plans"><p class="eyebrow">CLAIM YOUR RANK</p><h2>MEMBERSHIP</h2><div class="plans"><article class="plan" *ngFor="let plan of plans" [class.featured]="plan.name === 'Forge'"><h3>{{plan.name}}</h3><strong>₹{{plan.price | number}}</strong><p>{{plan.description}}</p><button class="btn" (click)="selectedPlan=plan.name; showForm=true">JOIN {{plan.name | uppercase}}</button></article></div></section>
    <section class="join" *ngIf="showForm"><div class="form-card"><button class="close" (click)="showForm=false">✕</button><p class="eyebrow">YOUR NEXT CHAPTER</p><h2>START NOW.</h2><form (ngSubmit)="submitEnquiry()"><input name="name" [(ngModel)]="name" placeholder="Your name" required><input name="phone" [(ngModel)]="phone" placeholder="Phone number" type="tel" required><select name="plan" [(ngModel)]="selectedPlan"><option *ngFor="let p of plans" [value]="p.name">{{p.name}}</option></select><button class="btn" type="submit" [disabled]="sending">{{sending ? 'SENDING…' : 'SEND REQUEST'}}</button><p class="notice" *ngIf="message">{{message}}</p></form></div></section>
  </main><footer><h2>LIFT.<br>OR LEAVE.</h2><a href="/dashboard">ADMIN DASHBOARD ↗</a></footer>`,
  styles: [`
  :host{display:block;background:#080808;color:#f2f0ec;min-height:100vh;font-family:Barlow,Arial,sans-serif}nav{position:absolute;z-index:5;top:0;left:0;right:0;padding:24px 5vw;display:flex;justify-content:space-between;align-items:center;background:linear-gradient(#000c,transparent)}nav a{color:inherit;text-decoration:none;margin-left:22px;font-weight:700}.brand{font:900 28px 'Big Shoulders Display';margin:0;letter-spacing:1px}.hero{min-height:740px;height:100svh;max-height:1000px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 70% 45%,#79300f 0,transparent 42%),repeating-linear-gradient(90deg,transparent 0 118px,#ffffff0b 118px 120px),linear-gradient(120deg,#111,#030303 65%)}.hero-art{position:absolute;right:5%;top:12%;height:85%;width:43%;display:grid;place-items:center;background:radial-gradient(ellipse,#ff5a0044,transparent 60%);font:900 clamp(100px,22vw,320px)/.8 'Big Shoulders Display';color:#ffffff12;transform:skew(-7deg)}.athlete{text-shadow:0 0 1px #ff5a00;letter-spacing:-.08em}.weight{position:absolute;bottom:12%;right:0;color:#ff5a00;font-size:20px;letter-spacing:.2em}.hero-copy{position:absolute;left:5vw;bottom:11%;z-index:2}.eyebrow{color:#ff5a00;font-weight:900;letter-spacing:.2em;font-size:12px}h1,h2,h3{font-family:'Big Shoulders Display',Impact,sans-serif;font-weight:900;line-height:.86;margin:20px 0;text-transform:uppercase}h1{font-size:clamp(100px,17vw,240px);letter-spacing:-.04em}h1 em{font-style:normal;color:#ff5a00}.lead{font-size:clamp(18px,2vw,26px);margin:24px 0}.actions{display:flex;gap:12px;flex-wrap:wrap}.btn{border:0;background:#ff5a00;color:#090909;padding:15px 22px;font:900 19px 'Big Shoulders Display';text-decoration:none;cursor:pointer;display:inline-block}.ghost{background:#ffffff20;color:#fff}.ticker{background:#ff5a00;color:#050505;white-space:nowrap;overflow:hidden;padding:12px 0;font:900 30px 'Big Shoulders Display';letter-spacing:.04em}.story,section:not(.join){padding:110px 5vw}.story h2,section h2,footer h2{font-size:clamp(70px,13vw,170px)}.story-copy{max-width:38ch;margin:30px 0 0 auto;font-size:21px;color:#c3c3c3}.zones{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:40px}.zones article{min-height:330px;padding:24px;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(transparent,#000),radial-gradient(circle at 70% 25%,#ff5a0070,transparent 55%),#202124;border:1px solid #ffffff12}.zones b{font:900 90px 'Big Shoulders Display';color:#ffffff25}.zones h3{font-size:48px}.zones p,.plan p{color:#b8b8b8}.plans{display:grid;gap:10px;margin-top:40px}.plan{padding:32px;background:linear-gradient(110deg,#373a40,#141517);display:grid;grid-template-columns:1fr auto;gap:12px 20px;align-items:end}.plan h3{font-size:clamp(45px,7vw,90px)}.plan strong{font:900 42px 'Big Shoulders Display'}.plan p{grid-column:1/-1}.plan.featured{background:#ff5a00;color:#000}.plan.featured p{color:#24150d}.join{padding:0 5vw 80px}.form-card{max-width:520px;padding:30px;background:#17181a;border-top:5px solid #ff5a00;position:relative}.form-card h2{font-size:70px}.form-card input,.form-card select{display:block;width:100%;padding:14px;margin:10px 0;background:#050505;border:1px solid #555;color:#fff}.close{position:absolute;right:20px;top:20px;background:none;border:0;color:#fff;font-size:22px}footer{padding:70px 5vw;color:#aaa;border-top:1px solid #333}footer a{color:#ff5a00}@media(max-width:700px){nav{padding:18px 5vw}nav a{margin-left:10px;font-size:13px}.hero{min-height:720px}.hero-art{width:100%;height:55%;top:15%;right:0;opacity:.55}.hero-copy{bottom:8%}h1{font-size:29vw}.actions .btn{width:100%;text-align:center}.zones{grid-template-columns:1fr}.zones article{min-height:250px}.plan{grid-template-columns:1fr}.plan strong{grid-row:2}.plan p{grid-column:1}}`]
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