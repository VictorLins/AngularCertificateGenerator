import { Component, ElementRef, Input, ViewChild, viewChild } from '@angular/core';
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CertificadoService } from '../../_services/certificado-service';
import { Certificado as CertificadoInterface } from '../../interfaces/certificado';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-certificado',
  imports: [SecondaryButton, RouterLink],
  templateUrl: './certificado.html',
  styleUrl: './certificado.css'
})
export class Certificado {
  id: string | null = null;
  certificado: CertificadoInterface | undefined;
  @ViewChild('certificadoContainer') certificadoContainer!: ElementRef;

  @Input() nome: string = '';
  @Input() atividades: string = '';
  @Input() dataEmissao: string = '';
  constructor(private certificadoService: CertificadoService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.id = params['id'];
      this.certificado = this.certificadoService.certificados.find(cert => cert.id === this.id);
    })
  }

  download() {
    if(this.certificado == undefined) return;

    html2canvas(this.certificadoContainer.nativeElement, {
      scale: 3
    }).then(canvas => {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `certificado-${this.certificado?.nome.replaceAll(" ","_")}.png`;
      link.click();
    }).catch(error => {
      console.error('Erro ao gerar o certificado:', error);
    } );
  }
}
