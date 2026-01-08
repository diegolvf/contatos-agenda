import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phone',
  standalone: false
})
export class PhonePipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) return '';

    // remove tudo que não for número
    const phone = value.replace(/\D/g, '');
    if (phone.length === 11) {
      return phone.replace(
        /(\d{2})(\d{5})(\d{4})/,
        '($1) $2-$3'
      );
    }

    if (phone.length === 10) {
      return phone.replace(
        /(\d{2})(\d{5})(\d{4})/,
        '($1) $2-$3'
      );
    }
    
    return value;
  }

}
