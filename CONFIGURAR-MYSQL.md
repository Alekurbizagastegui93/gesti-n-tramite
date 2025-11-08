# 🔧 Configurar Contraseña de MySQL

## ❌ Error Actual

```
Access denied for user 'root'@'localhost' (using password: YES)
```

Este error significa que la contraseña en el archivo `.env` no coincide con tu contraseña real de MySQL.

## ✅ Solución

### Opción 1: Si NO tienes contraseña en MySQL

1. Edita el archivo `.env`
2. Cambia esta línea:
   ```env
   DB_PASS=tu_password
   ```
   Por esta (deja vacío):
   ```env
   DB_PASS=
   ```

### Opción 2: Si SÍ tienes contraseña en MySQL

1. Edita el archivo `.env`
2. Cambia esta línea:
   ```env
   DB_PASS=tu_password
   ```
   Por tu contraseña real:
   ```env
   DB_PASS=tu_contraseña_real_aqui
   ```

### Opción 3: Cambiar la contraseña de MySQL

Si no recuerdas tu contraseña o quieres configurar una nueva:

1. **Abre MySQL Command Line Client** o **MySQL Workbench**
2. **Conecta como root** (sin contraseña o con la que tengas)
3. **Ejecuta:**
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'nueva_contraseña';
   FLUSH PRIVILEGES;
   ```
4. **Actualiza el `.env`** con la nueva contraseña:
   ```env
   DB_PASS=nueva_contraseña
   ```

## 📝 Verificar Configuración

Después de editar el `.env`, reinicia el servidor:

```bash
# Detén el servidor (Ctrl+C)
npm start
```

Deberías ver:
```
✅ MySQL conectado exitosamente
```

## 🆘 Si aún no funciona

1. **Verifica que MySQL esté corriendo:**
   - Abre "Servicios" en Windows
   - Busca "MySQL" y verifica que esté "En ejecución"

2. **Prueba conectarte manualmente:**
   ```bash
   mysql -u root -p
   ```
   (Te pedirá la contraseña)

3. **Crea la base de datos si no existe:**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

