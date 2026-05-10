# Test APIs Using Postman

## 1. CREATE API

### Method
```http
POST
```

### URL
```text
http://localhost:3000/api/users
```

### Body → JSON
```json
{
    "name": "Limesh",
    "email": "limesh@gmail.com",
    "age": 21
}
```

---

## 2. READ API

### Method
```http
GET
```

### URL
```text
http://localhost:3000/api/users
```

---

## 3. UPDATE API

### Method
```http
PUT
```

### URL
```text
http://localhost:3000/api/users/USER_ID
```

### Example
```text
http://localhost:3000/api/users/681f1c123456789
```

### Body
```json
{
    "age": 25
}
```

---

## 4. DELETE API

### Method
```http
DELETE
```

### URL
```text
http://localhost:3000/api/users/USER_ID
```
