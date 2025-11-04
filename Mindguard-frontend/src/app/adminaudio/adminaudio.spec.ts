import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Adminaudio } from './adminaudio';

describe('Adminaudio', () => {
  let component: Adminaudio;
  let fixture: ComponentFixture<Adminaudio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adminaudio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Adminaudio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
