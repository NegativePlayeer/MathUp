## Development

### Prerequisites

- .NET SDK
- EF Core CLI: `dotnet tool install --global dotnet-ef`

All commands below are run from the repository root.

### Run the API

```bash
dotnet run --project Mu.Api      # run once
dotnet watch --project Mu.Api    # run with hot reload
```

Swagger UI (Development only): `/swagger`

### Migrations

| Command                                                           | When to use                                                  |
| ----------------------------------------------------------------- | ------------------------------------------------------------ |
| `dotnet ef migrations has-pending-model-changes --project Mu.Api` | Check whether the model changed since the last migration     |
| `dotnet ef migrations add <Name> --project Mu.Api`                | Create a migration after changing entities or `DbContext`    |
| `dotnet ef migrations list --project Mu.Api`                      | List migrations; not-yet-applied ones are marked `(Pending)` |
| `dotnet ef database update --project Mu.Api`                      | Apply all pending migrations to the database                 |
| `dotnet ef migrations remove --project Mu.Api`                    | Delete the last migration, **only if it is not applied yet** |
| `dotnet ef database update <PreviousMigration> --project Mu.Api`  | Roll back the database to an earlier migration               |

**Workflow:** change the model → `has-pending-model-changes` → `migrations add` → **review the generated file** → `database update`

**Undo an applied migration:** `database update <PreviousMigration>` → `migrations remove`
