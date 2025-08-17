import { Component, OnInit } from '@angular/core';
import { FaceSnape_class } from '../models/FaceSnape_class';
import { DatePipe, DecimalPipe, LowerCasePipe, NgClass, NgStyle, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { FaceSnapeService } from '../services/face-snaps.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-single-face-snape',
  imports: [
    NgStyle,
    NgClass,
    TitleCasePipe,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './single-face-snape.html',
  styleUrl: './single-face-snape.scss'
})
export class SingleFaceSnape implements OnInit{
   faceSnap!: FaceSnape_class;
   snapButton!: string;
   myLargeNumber = 4346234.36

  constructor(private faceSnapsService: FaceSnapeService, private route: ActivatedRoute) {}

  // title!: string;
  // description!: string;
  // createdAt!: Date;
  // snaps!: number;
  // imageUrl!: string;
  

  ngOnInit(): void {
 
    this.snapButton = 'On Snap'

    this.getFaceSnap()
  }

  onAddSnap(){
    if (this.snapButton == 'On Snap'){
      this.faceSnap.addSnap();
      this.snapButton = 'Oops, UnSnap'
    }
    else {
      this.faceSnap.removeSnap();
      this.snapButton = 'On Snap'
    }
    
  }
  private getFaceSnap(){
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnap = this.faceSnapsService.getFaceSnapById(faceSnapId)
  }
}
