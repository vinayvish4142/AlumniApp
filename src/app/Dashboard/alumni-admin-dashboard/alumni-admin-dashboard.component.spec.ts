import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumniAdminDashboardComponent } from './alumni-admin-dashboard.component';

describe('AlumniAdminDashboardComponent', () => {
  let component: AlumniAdminDashboardComponent;
  let fixture: ComponentFixture<AlumniAdminDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumniAdminDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumniAdminDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
