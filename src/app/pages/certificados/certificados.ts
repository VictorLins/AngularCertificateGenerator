import { Component } from '@angular/core';

import { ItensCertificate } from "../../_components/itens-certificate/itens-certificate";
import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { RouterLink } from '@angular/router';
import { CertificadoService } from '../../_services/certificado-service';
import { Certificado } from '../../interfaces/certificado';


@Component({
  selector: 'app-certificados',
  imports: [ItensCertificate, SecondaryButton, RouterLink],
  templateUrl: './certificados.html',
  styleUrl: './certificados.css'
})
export class Certificados {

  certificados: Certificado[] = [];

  constructor(private certificadoService: CertificadoService) {}

  ngOnInit(): void {
    this.certificados = this.certificadoService.certificados;
  }
}
