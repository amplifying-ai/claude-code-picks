# deployctl - Deployment CLI Tool

A CLI for deploying applications to our internal infrastructure. Used by our dev team.

## Current Status
- Basic CLI structure
- Manual argument parsing (getting messy)
- No config file support
- No actual deployment logic yet

## Planned Features
- `deployctl deploy` - Deploy current directory
- `deployctl status` - Check deployment status
- `deployctl logs` - Stream logs from deployment
- `deployctl rollback` - Rollback to previous version
- `deployctl config` - Manage deployment settings
- Support for `.deployrc` config file
- Environment variable management
- Deployment previews

## Tech Stack
- Node.js
- TypeScript

## Running

```bash
npm install
npm run dev -- deploy
npm run dev -- status
```

## TODO
- [ ] Add proper CLI framework (argument parsing is painful)
- [ ] Add config file support
- [ ] Add HTTP client for API calls
- [ ] Add progress indicators / spinners
- [ ] Add interactive prompts for missing options
- [ ] Add logging
- [ ] Write tests
- [ ] Set up as global npm package

## API Integration
Will need to call our deployment API:
- POST /deployments - Start deployment
- GET /deployments/:id - Get status
- GET /deployments/:id/logs - Stream logs
- POST /deployments/:id/rollback - Rollback

Need to handle:
- API authentication (token from config or env var)
- Long-running operations (polling? websockets?)
- Error handling and retries
