import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  template: `<main class="admin"><a href="/">← BACK TO SITE</a><p class="eyebrow">IRONREIGN CONTROL ROOM</p><h1>ADMIN<br><em>DASHBOARD.</em></h1><p class="intro">Manage enquiries, members and memberships from one place.</p><div class="grid"><article><small>ACTIVE MEMBERS</small><strong>—</strong></article><article><small>NEW ENQUIRIES</small><strong>—</strong></article><article><small>MONTHLY REVENUE</small><strong>—</strong></article></div><section><h2>MEMBERS & ENQUIRIES</h2><p>Connect the Spring Boot API to load live records. Admin authentication will protect this dashboard.</p></section></main>`,
  styles: [`:host{display:block;min-height:100vh;background:#080808;color:#f2f0ec;padding:40px 5vw;font-family:Barlow,Arial}.admin{max-width:1100px;margin:auto}.admin a{color:#ff5a00;text-decoration:none;font-weight:800}.eyebrow{margin-top:70px;color:#ff5a00;letter-spacing:.2em;font-weight:900}h1,h2{font-family:'Big Shoulders Display';font-weight:900;line-height:.85}h1{font-size:clamp(80px,14vw,170px)}h1 em{font-style:normal;color:#ff5a00}.intro{font-size:22px;color:#bbb}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:50px 0}.grid article{background:#191a1c;padding:25px}.grid small{display:block;color:#aaa}.grid strong{font:900 60px 'Big Shoulders Display';color:#ff5a00}section{border-top:1px solid #444;padding-top:30px}h2{font-size:55px}section p{color:#aaa}@media(max-width:650px){.grid{grid-template-columns:1fr}}`]
})
export class AdminComponent {}