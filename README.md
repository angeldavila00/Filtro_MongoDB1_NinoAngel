db.incautaciones.aggregate([
    {
        $group: {
            _id: "$COD_MUNI",
            nomMuni: { $first: "$MUNICIPIO" },
            codDepto: { $first: "$COD_DEPTO" }
        }
    },
    { $project: { codMuni: "$_id", nomMuni: 1, codDepto: 1, _id: 0 } },

    { $merge: { into: "municipios", on: "codMuni", whenMatched: "merge", whenNotMatched: "insert" } }
]);


db.municipios.createIndex({ codMuni: 1 }, { unique: true });

db.incautaciones.aggregate([
    {
        $group: {
            _id: "$COD_MUNI",
            nomMuni: { $first: "$MUNICIPIO" },
            codDepto: { $first: "$COD_DEPTO" }
        }
    },
    {
        $project: {
            codMuni: "$_id",
            nomMuni: 1,
            codDepto: 1,
            _id: 0
        }
    },
    {
        $merge: {
            into: "municipios",
            on: "codMuni",
            whenMatched: "merge",
            whenNotMatched: "insert"
        }
    }
]);