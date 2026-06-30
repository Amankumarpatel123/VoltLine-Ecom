// The async import boundary is REQUIRED by Module Federation: it lets webpack
// negotiate shared dependency versions before any app code executes.
import("./bootstrap");
