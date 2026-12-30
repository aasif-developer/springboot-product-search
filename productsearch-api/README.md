# Product Search API

## Requirements

- Java 21
- Windows PowerShell (the Maven wrapper is included)

## Run locally

From the `productsearch-api` directory:

```powershell
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

By default, the application listens on port 8081. Open:

- Home page: http://localhost:8081/
- Food search: http://localhost:8081/fooditem/search.html
- Health check: http://localhost:8081/health
- H2 console: http://localhost:8081/h2-console

The H2 console JDBC URL is `jdbc:h2:mem:fooddb`; username is `sa` and the password is blank.
To use another port, set `PORT` before starting the application, for example:

```powershell
$env:PORT = "8090"
.\mvnw.cmd spring-boot:run
```

Search API example:

```text
GET http://localhost:8081/api/fooditem/search?query=idly
```

The database is in memory, so it is recreated with the sample food items each time the app starts.
