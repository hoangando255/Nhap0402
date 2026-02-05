import {Component, computed, signal} from '@angular/core';
@Component({
  selector: 'app-counter',
  standalone: true,
  templateUrl:'signal.html',
})
export class SignalComponent {
  count = signal(0);

  tang(){
    this.count.set(this.count() + 1);
  }
  giam(){
    this.count.update(v => v -1);
  }

  price = signal(200);
  quantity = signal(2);
  total = computed(() => this.price() * this.quantity());
}

