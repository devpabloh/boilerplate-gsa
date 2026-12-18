import { useState } from 'react';
import { Pagination } from '@/components/Pagination';
import { Text } from '@/components/Text';

export function PaginationDemo() {
  const [pagina, setPagina] = useState(6);

  return (
    <div className="space-y-3">
      <Text variant="apoio" role="status">
        Mostrando os pedidos {(pagina - 1) * 10 + 1} a {pagina * 10} de 200
      </Text>
      <Pagination page={pagina} totalPages={20} onPageChange={setPagina} />
    </div>
  );
}
