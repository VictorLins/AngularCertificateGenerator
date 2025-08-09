import { Component, Input } from '@angular/core';
import { SecondaryButton } from "../secondary-button/secondary-button";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-itens-certificate',
  imports: [SecondaryButton],
  templateUrl: './itens-certificate.html',
  styleUrl: './itens-certificate.css'
})
export class ItensCertificate {
  @Input() nomeAluno: string ='';
  @Input() dataEmissao: string = '';
  @Input() id: string = '';

  constructor(private router: Router) {}

  redireciona(){
    this.router.navigate(['/certificados', this.id])
  }
}
