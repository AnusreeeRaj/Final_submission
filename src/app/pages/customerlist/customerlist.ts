import { ChangeDetectorRef, Component } from '@angular/core';
import { Service } from '../../service';

@Component({
  selector: 'app-customerlist',
  imports: [],
  templateUrl: './customerlist.html',
  styleUrl: './customerlist.css',
})
export class Customerlist {
customers:any[]=[];
  constructor(private service:Service,private cdr:ChangeDetectorRef){}
  ngOnInit() {
    this.service.getProduct().subscribe((data:any) => 
    { this.customers=data;
      this.cdr.detectChanges();
    });
  
  }
}
