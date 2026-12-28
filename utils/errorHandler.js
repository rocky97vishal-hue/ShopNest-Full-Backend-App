// Global errorHandler function
const errorHandler = (err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        message: err.message || "Something went wrong"
    });
};

// Exporting the essentials
module.exports = errorHandler;