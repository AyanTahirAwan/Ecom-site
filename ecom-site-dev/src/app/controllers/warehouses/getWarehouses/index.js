const { sql } = require("~root/lib/database");
const { paginate, FILTERS } = require("~root/lib/paginate");

const getWarehouses = async (req, res) => {
  const resultset = await paginate({
    basePath: req.path,
    baseTable: "warehouses",
    selectFields: ["warehouses.name", "warehouses.location"],
    joinStatements: [],
    sortableAttributes: ["warehouses.name", "warehouses.location"],
    filterableAttributes: [
      {
        column: "warehouses.id",
        operations: [
          FILTERS.equals,
          FILTERS.notEquals,
          FILTERS.in,
          FILTERS.notIn
        ]
      },
      {
        column: "warehouses.name",
        operations: [
          FILTERS.equals,
          FILTERS.notEquals,
          FILTERS.isNull,
          FILTERS.isNotNull,
          FILTERS.in,
          FILTERS.notIn,
          FILTERS.contains,
          FILTERS.startsWith,
          FILTERS.endsWith,
          FILTERS.containsIgnoreCase,
          FILTERS.startsWithIgnoreCase,
          FILTERS.endsWithIgnoreCase,
          FILTERS.matchesRegExp
        ]
      },
      {
        column: "warehouses.location",
        operations: [
          FILTERS.equals,
          FILTERS.notEquals,
          FILTERS.isNull,
          FILTERS.isNotNull,
          FILTERS.in,
          FILTERS.notIn,
          FILTERS.contains,
          FILTERS.startsWith,
          FILTERS.endsWith,
          FILTERS.containsIgnoreCase,
          FILTERS.startsWithIgnoreCase,
          FILTERS.endsWithIgnoreCase,
          FILTERS.matchesRegExp
        ]
      },
      {
        column: "warehouses.created_at",
        operations: [
          FILTERS.equals,
          FILTERS.notEquals,
          FILTERS.in,
          FILTERS.notIn,
          FILTERS.isDateAfter,
          FILTERS.isDateOnOrAfter,
          FILTERS.isDateBefore,
          FILTERS.isDateOnOrBefore,
          FILTERS.isDateBetween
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

module.exports = getWarehouses;
