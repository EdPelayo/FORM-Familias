# FORM-Familias

Biblioteca de familias de Revit que descarga el configurador FORM. Ubicación temporal, en pruebas.

## Organización

```text
catalogo.json                         Lista de familias y versión vigente
CWK-Casework/                         Categoría
  CWK_Kitchen_Module_RVT24/           Familia
    0.1.0/                            Versión
      CWK_Kitchen_Module_RVT24.rfa
```

- **Categorías:** los mismos nombres que en la BIM Library, por ejemplo `CWK-Casework` o `DOR-Doors`.
- **Archivo:** conserva siempre el mismo nombre, porque Revit identifica la familia por él.
- **Versiones:** cada cambio va en una carpeta nueva. No se sustituye un archivo ya publicado.
- **`catalogo.json`:** lo genera el script `Add-FamilyToLibrary.ps1` de FORM. No hace falta editarlo a mano.
