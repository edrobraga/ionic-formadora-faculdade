import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class SobrePage implements OnInit {

  r: number = 0;
  g: number = 0;
  b: number = 0;


  backgroundColor: string = '#ffffff';

  buttonColor: string = '#3880ff';

  constructor(private router: Router) {}

  ngOnInit(): void {}

  irParaHome(): void {
    this.router.navigate(['/home']);
  }
pegarRGB(): string {
    const r = Number(
      (document.getElementById('r') as HTMLInputElement).value
    );

    const g = Number(
      (document.getElementById('g') as HTMLInputElement).value
    );

    const b = Number(
      (document.getElementById('b') as HTMLInputElement).value
    );

    return `rgb(${r}, ${g}, ${b})`;
  }

  
  alterarBotao(): void {
    const cor = this.pegarRGB();

    this.buttonColor = cor;

    const botao1 = document.querySelectorAll('button')[0] as HTMLElement;
    if (botao1) {
      botao1.style.backgroundColor = cor;
    }
  }

  alterarFundo(): void {
    const cor = this.pegarRGB();

    this.backgroundColor = cor;

    const ionContent = document.querySelector('ion-content') as HTMLElement;
    if (ionContent) {
      ionContent.style.setProperty('--background', cor);
    }
  }


}
