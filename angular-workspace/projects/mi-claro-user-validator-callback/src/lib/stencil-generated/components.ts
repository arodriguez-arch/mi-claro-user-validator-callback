/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import { Components } from 'dist/mi-claro-user-validator-callback';


@ProxyCmp({
  inputs: ['callbackUrl', 'environment', 'useMockApi']
})
@Component({
  selector: 'mi-claro-user-validation-callback',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['callbackUrl', 'environment', 'useMockApi'],
  outputs: ['validationComplete', 'validationError'],
  standalone: false
})
export class MiClaroUserValidationCallback {
  protected el: HTMLMiClaroUserValidationCallbackElement;
  @Output() validationComplete = new EventEmitter<CustomEvent<{ success: boolean; token?: string }>>();
  @Output() validationError = new EventEmitter<CustomEvent<{ error: string }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface MiClaroUserValidationCallback extends Components.MiClaroUserValidationCallback {

  validationComplete: EventEmitter<CustomEvent<{ success: boolean; token?: string }>>;

  validationError: EventEmitter<CustomEvent<{ error: string }>>;
}


