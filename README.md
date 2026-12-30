# FORM-Familias

Biblioteca de familias de Revit que descarga el configurador FORM. Ubicación temporal, en pruebas.

## Organización

```text
catalogo.json                         Lista de familias y versión vigente (automático)
CWK-Casework/                         Categoría
  CWK_Kitchen_Module_RVT24.rfa        Familia: un solo archivo
```

## Actualizar una familia

1. Entra en la carpeta de su categoría, por ejemplo `CWK-Casework`.
2. **Add file → Upload files** y arrastra el `.rfa` **con el mismo nombre**.
3. Escribe qué ha cambiado y pulsa **Commit changes**.

También vale hacer commit y push con Git o TortoiseGit; en ese caso, haz antes un pull.

GitHub asigna la versión siguiente (0.1.0 → 0.2.0) y actualiza `catalogo.json` en un minuto aproximadamente. El resultado se ve en la pestaña **Actions**. Desde ese momento FORM ofrece la versión nueva a todos los usuarios.

- **Categorías:** los mismos nombres que en la BIM Library, por ejemplo `CWK-Casework` o `DOR-Doors`.
- **Nombre del archivo:** no lo cambies, porque Revit identifica la familia por él. Sin espacios ni paréntesis.
- **Versiones anteriores:** están en el historial del archivo (**History**).
- **`catalogo.json`:** no se edita a mano.
