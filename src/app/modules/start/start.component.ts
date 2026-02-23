import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BasicButtonComponent } from '../../components/buttons/basic-button/basic-button.component';

@Component({
    selector: 'start',
    templateUrl: './start.component.html',
    imports: [BasicButtonComponent],
})
export class StartComponent implements OnInit {
    constructor(private router: Router) {}

    goToSimpleAccount(): void {
        this.router.navigate(['simple-account']);
    }

    goToHdAccount(): void {
        this.router.navigate(['hd-account']);
    }

    ngOnInit(): void {}
}
