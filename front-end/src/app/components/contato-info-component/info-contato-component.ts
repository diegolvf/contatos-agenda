import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContatoService } from '../../services/contato-service';
import { GrupoService } from '../../services/grupo-service';
import { Contato } from '../../models/contato-model';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';
import { AbstractControl } from '@angular/forms';
import { ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-info-contato-component',
  standalone: false,
  templateUrl: './info-contato-component.html',
  styleUrl: './info-contato-component.css',
})
export class ContatoDetalheComponent implements OnInit {

  id: number | null = null;
  grupos: any[] = [];
  form!: FormGroup;   // <-- Reactive Forms!

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private contatoService: ContatoService,
    private grupoService: GrupoService
  ) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // Criar o formulário vazio
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      nickname: [''],
      email: ['', [Validators.required, Validators.email]],
      phonenumber: ['', [Validators.required, phoneValidator]],
      address: ['', Validators.required],
      occupation: ['', Validators.required],
      birthday: ['', [Validators.required, this.pastDateValidator.bind(this)]],
      grupoId: [null, Validators.required]
    });


    // Carregar dados do contato para preencher o formulário
    this.contatoService.findById(this.id).subscribe(res => {
      this.form.patchValue({
        name: res.name,
        nickname: res.nickname,
        email: res.email,
        phonenumber: formatPhoneForView(res.phonenumber),
        address: res.address,
        occupation: res.occupation,
        birthday: formatDateForInput(res.birthday),
        grupoId: res.grupoId
      });
    });

    // Carregar lista de grupos
    this.grupoService.findAll().subscribe(res => {
      this.grupos = res;
    });
  }

  pastDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return selectedDate > today ? { futureDate: true } : null;
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.form.value,
      phonenumber: this.form.value.phonenumber?.replace(/\D/g, ''),
      birthday: this.form.value.birthday // já estará yyyy-MM-dd
    };

    if (this.id) {
      this.contatoService.update(this.id, payload).subscribe(() => {
        this.router.navigate(['/contatos']);
      });
    }
  }
}

function phoneValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }

  const digits = control.value.replace(/\D/g, '');

  if (digits.length === 10 || digits.length === 11) {
    return null;
  }

  return { phoneInvalid: true };
}

function formatPhoneForView(value: string): string {
  if (!value) return '';

  const digits = value.replace(/\D/g, '');

  if (digits.length === 11) {
    return digits.replace(
      /(\d{2})(\d{5})(\d{4})/,
      '($1) $2-$3'
    );
  }

  if (digits.length === 10) {
    return digits.replace(
      /(\d{2})(\d{4})(\d{4})/,
      '($1) $2-$3'
    );
  }

  return value;
}

function formatDateForInput(value: string): string {
  if (!value) return '';

  // Se já estiver no formato yyyy-MM-dd, retorna direto
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  // Converte dd/MM/yyyy → yyyy-MM-dd
  const parts = value.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }

  return value;
}


