import { inject, Injectable, signal } from '@angular/core';
import { ICategoria, IResponse, ISearch } from '../interfaces';
import { BaseService } from './base-service';
import { AlertService } from './alert.service';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService extends BaseService<ICategoria> {
  protected override source: string = 'categorias';
  private categoriaSignal = signal<ICategoria[]>([]);

  get categorias$() {
    return this.categoriaSignal;
  }

  public search: ISearch = { page: 1, size: 10 };
  public totalItems: any = [];
  private alertService: AlertService = inject(AlertService);

  getAll() {
    this.findAllWithParams({ page: this.search.page, size: this.search.size }).subscribe({
      next: (response: IResponse<ICategoria[]>) => {
        this.search = { ...this.search, ...response.meta };
        this.totalItems = Array.from({ length: this.search.totalPages ?? 0 }, (_, i) => i + 1);
        this.categoriaSignal.set(response.data);
      },
      error: (err: any) => console.error('error', err)
    });
  }

  save(item: ICategoria) {
    this.add(item).subscribe({
      next: (response: IResponse<ICategoria>) => {
        this.alertService.displayAlert('success', response.message, 'center', 'top', ['success-snackbar']);
        this.getAll();
      },
      error: (err: any) => {
        this.alertService.displayAlert('error', 'Error al guardar la categoría', 'center', 'top', ['error-snackbar']);
        console.error('error', err);
      }
    });
  }

  update(item: ICategoria) {
    if (!item.id) return;
    this.edit(item.id, item).subscribe({
      next: (response: IResponse<ICategoria>) => {
        this.alertService.displayAlert('success', response.message, 'center', 'top', ['success-snackbar']);
        this.getAll();
      },
      error: (err: any) => {
        this.alertService.displayAlert('error', 'Error al actualizar la categoría', 'center', 'top', ['error-snackbar']);
        console.error('error', err);
      }
    });
  }

  delete(item: ICategoria) {
    if (!item.id) return;
    this.del(item.id).subscribe({
      next: (response: IResponse<ICategoria>) => {
        this.alertService.displayAlert('success', response.message, 'center', 'top', ['success-snackbar']);
        this.getAll();
      },
      error: (err: any) => {
        this.alertService.displayAlert('error', 'Error al eliminar la categoría', 'center', 'top', ['error-snackbar']);
        console.error('error', err);
      }
    });
  }
}
