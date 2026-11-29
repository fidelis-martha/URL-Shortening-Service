const express = require("express");
const crypto = require("crypto");
const pool = require("../db");

const router = express.Router();

router.post("/shorten", async (req, res) => {
  const url = req.body?.url;

  if (typeof url !== "string" || !url.trim()) {
    return res.status(400).json({
      error: "A URL is required",
    });
  }

  try {
    const parsedURL = new URL(url.trim());

    if (!["http:", "https:"].includes(parsedURL.protocol)) {
      return res.status(400).json({
        error: "Only HTTP and HTTPS URLs are allowed",
      });
    }

    // Generate and save a unique short code
    for (let attempt = 0; attempt < 5; attempt++) {
      const shortCode = crypto.randomBytes(6).toString("base64url");

      const result = await pool.query(
        `INSERT INTO urls (original_url, short_code)
         VALUES ($1, $2)
         ON CONFLICT (short_code) DO NOTHING
         RETURNING
           id::text AS id,
           original_url AS url,
           short_code AS "shortCode",
           created_at AS "createdAt",
           updated_at AS "updatedAt"`,
        [parsedURL.href, shortCode]
      );

  if (result.rowCount > 0) {
  const savedUrl = result.rows[0];

  const baseUrl =
    process.env.PUBLIC_BASE_URL ||
    `http://localhost:${process.env.PORT || 3000}`;

  return res.status(201).json({
    ...savedUrl,
    shortUrl: `${baseUrl}/r/${savedUrl.shortCode}`,
  });
}
    }

    return res.status(500).json({
      error: "Could not generate a unique short code",
    });
  } catch (error) {
    if (error.code) {
      console.error(error);
      return res.status(500).json({
        error: "Failed to create short URL",
      });
    }

    return res.status(400).json({
      error: "Invalid URL",
    });
  }
});

// Retrieve the original URL
router.get("/shorten/:code", async (req, res) => {
  try {
    const { code } = req.params;

    const result = await pool.query(
      `UPDATE urls
       SET access_count = access_count + 1
       WHERE short_code = $1
       RETURNING
         id::text AS id,
         original_url AS url,
         short_code AS "shortCode",
         created_at AS "createdAt",
         updated_at AS "updatedAt"`,
      [code]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Failed to retrieve URL",
    });
  }
});


router.get("/shorten/:code/stats", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         id::text AS id,
         original_url AS url,
         short_code AS "shortCode",
         created_at AS "createdAt",
         updated_at AS "updatedAt",
         access_count AS "accessCount"
       FROM urls
       WHERE short_code = $1`,
      [req.params.code]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Failed to retrieve statistics",
    });
  }
});

// Update an existing short URL
router.put("/shorten/:code", async (req, res) => {
  const url = req.body?.url;

  if (typeof url !== "string" || !url.trim()) {
    return res.status(400).json({
      error: "A URL is required",
    });
  }

  let parsedURL;

  try {
    parsedURL = new URL(url.trim());
  } catch {
    return res.status(400).json({
      error: "Invalid URL",
    });
  }

  if (!["http:", "https:"].includes(parsedURL.protocol)) {
    return res.status(400).json({
      error: "Only HTTP and HTTPS URLs are allowed",
    });
  }

  try {
    const result = await pool.query(
      `UPDATE urls
       SET original_url = $1,
           updated_at = NOW()
       WHERE short_code = $2
       RETURNING
         id::text AS id,
         original_url AS url,
         short_code AS "shortCode",
         created_at AS "createdAt",
         updated_at AS "updatedAt"`,
      [parsedURL.href, req.params.code]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Failed to update URL",
    });
  }
});

// Delete an existing short URL
router.delete("/shorten/:code", async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM urls
       WHERE short_code = $1
       RETURNING id`,
      [req.params.code]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Failed to delete URL",
    });
  }
});

router.get("/r/:code", async (req, res) => {
  try {
    const { code } = req.params;

    const result = await pool.query(
      `UPDATE urls
       SET access_count = access_count + 1
       WHERE short_code = $1
       RETURNING original_url`,
      [code]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    return res.redirect(302, result.rows[0].original_url);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to redirect URL",
    });
  }
});
module.exports = router;