# Copy Trading Bridge

A small Express and PostgreSQL API that stores trades from a master trading account so that follower accounts can mirror them. A master-side script posts each new trade; follower-side scripts read the trades they haven't copied yet and mark them as traded or closed.

## Endpoints

Base path: `/api/trade`

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/save` | Save a new master trade. Required: `tradingsymbol` (string), `lotsize` (number), `orderticketno` (number), `ordertype` (string, stored upper-case), `tradeopenprice` (number) |
| GET | `/getData/:isTraded?` | List trades. Pass `false` to get only trades not yet copied, `true` for copied ones, or nothing for all |
| POST | `/:tradeOpenPrice` | Update the trade with that open price: `istraded`, `isclosed`, `isclosedbymaster` |

Each trade also has optional `targetprice` and `stoplossprice` fields.

## Stack

Node.js, Express, Sequelize, PostgreSQL. The table is created by the migration in `migrations/`.

## Run it

```bash
npm install
cp .env.example .env        # set DATABASE_URL to your PostgreSQL connection string
export $(cat .env | xargs)  # or set DATABASE_URL in your shell
npx sequelize-cli db:migrate
node index.js               # http://localhost:8080
```

The database connection comes from the `DATABASE_URL` environment variable (see `config/config.json`). The environment defaults to `test` unless `NODE_ENV` is set; all environments read `DATABASE_URL`.
