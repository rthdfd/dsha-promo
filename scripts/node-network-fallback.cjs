// Remotion starts a local asset server and asks Node for network interfaces.
// Some Android/proot runtimes deny uv_interface_addresses (EACCES/13).
// Keep the normal result untouched; only provide loopback when that syscall fails.
const os = require('node:os');
const originalNetworkInterfaces = os.networkInterfaces.bind(os);

os.networkInterfaces = function networkInterfacesWithLoopbackFallback() {
  try {
    return originalNetworkInterfaces();
  } catch (error) {
    const code = error && typeof error === 'object' ? error.code : undefined;
    const syscall = error && typeof error === 'object' ? error.syscall : undefined;
    if (code !== 'ERR_SYSTEM_ERROR' && syscall !== 'uv_interface_addresses') {
      throw error;
    }
    return {
      lo: [
        {
          address: '127.0.0.1',
          netmask: '255.0.0.0',
          family: 'IPv4',
          mac: '00:00:00:00:00:00',
          internal: true,
          cidr: '127.0.0.1/8',
        },
      ],
    };
  }
};
