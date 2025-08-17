import { Injectable } from '@angular/core'
import { FaceSnape } from '../face-snape/face-snape'
import { FaceSnape_class } from '../models/FaceSnape_class';

@Injectable({
    providedIn: 'root'
})
export class FaceSnapeService{
    private faceSnaps: FaceSnape_class[] = [
         new FaceSnape_class(
        'Archibald',
        'Mon meilleur ami depuis toujours !',
        'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg',
        new Date(),
        10
      ),
      new FaceSnape_class(
        'Three Rock Mountain',
        'Un endroit magnifique pour les randonnées.',
        'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Three_Rock_Mountain_Southern_Tor.jpg/2880px-Three_Rock_Mountain_Southern_Tor.jpg',
        new Date(),
        6
      ).withLocation('à la montagne'),
      new FaceSnape_class(
        'Un bon repas',
        'Mmmh que c\'est bon !',
        'https://wtop.com/wp-content/uploads/2020/06/HEALTHYFRESH.jpg',
        new Date(),
        156
      )
    ];

    getFaceSnaps(): FaceSnape_class[] {
        return [...this.faceSnaps];
    }
  
    getFaceSnapById(faceSnapId: string): FaceSnape_class {
        const foundFaceSnap = this.faceSnaps.find(faceSnap => faceSnap.id === faceSnapId);
        if (!foundFaceSnap) {
            throw new Error('faceSnape not found')
        }
        return foundFaceSnap
    }
    snapFaceSnapById(faceSnapId: string): void {
        const foundFaceSnap = this.faceSnaps.find(faceSnape => faceSnape.id === faceSnapId);
        if (!foundFaceSnap) {
            throw new Error('FaceSnap not found!');
        }
        foundFaceSnap.addSnap();
     }
}