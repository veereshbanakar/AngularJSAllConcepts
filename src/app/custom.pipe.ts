import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom'
})
export class CustomPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    if(value==null||value==undefined|| value=='')
      return 'NA';
    else
    return value ? '+91 '+value:value;
  }

}
