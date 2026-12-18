import { useEffect } from 'react';

// CUSTOM HOOK: cambia el título de la pestaña del navegador.
// document.title está fuera de React, por eso se toca dentro de un useEffect.
function usePageTitle(title) {
  useEffect(
    function updateDocumentTitle() {
      document.title = title + ' · Relatos de papel';
    },
    [title]
  );
}

export default usePageTitle;
