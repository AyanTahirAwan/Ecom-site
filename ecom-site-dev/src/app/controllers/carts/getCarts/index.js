const { sql } = require("~root/lib/database");
const { paginate, FILTERS } = require("~root/lib/paginate");

const getCarts = async (req, res) => {
  const resultset = await paginate({
    basePath: req.path,
    baseTable: "carts",
    selectFields: ["carts.id", "carts.user_id"],
    joinStatements: [sql`LEFT JOIN users ON carts.user_id = users.id`],
    sortableAttributes: ["carts.id", "carts.user_id"],
    filterableAttributes: [
      {
        column: "carts.id",
        operations: [
          FILTERS.equals,
          FILTERS.notEquals,
          FILTERS.in,
          FILTERS.notIn
        ]
      },
      {
        column: "carts.user_id",
        operations: [
          FILTERS.equals,
          FILTERS.notEquals,
          FILTERS.in,
          FILTERS.notIn
        ]
      }
    ],

    sortBy: req.query.sort_by,
    limit: req.query.page_size,
    page: req.query.page, // "first" | "last" | null
    direction: req.query.direction, // next | previous
    filters: req.query.filters,
    cursorValues: req.query.cursor
  });

  return res.send(resultset);
};

module.exports = getCarts;
