import { jest } from "@jest/globals";
import { requireAdmin } from "../middleware/authentication.js";

describe("Admin Authorization Testing", () => {

    test("Should allow admin users", () => {

        const req = {
            user: {
                role: "admin"
            }
        };

        const res = {};

        const next = jest.fn();

        requireAdmin(req, res, next);

        expect(next).toHaveBeenCalledTimes(1);

    });

    test("Should reject patient users", () => {

        const req = {
            user: {
                role: "patient"
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        const next = jest.fn();

        requireAdmin(req, res, next);

        expect(res.status).toHaveBeenCalledWith(200);

        expect(res.json).toHaveBeenCalledWith({
            message: "Forbidden: Admin access required"
        });

        expect(next).not.toHaveBeenCalled();

    });

});