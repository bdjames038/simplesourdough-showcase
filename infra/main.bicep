@description('Name of the Static Web App (supplied by the workflow; no default so a run can never silently target the wrong app)')
param appName string

// This site is locked to the Free tier in West Europe. Widen these lists deliberately if that ever changes.
@description('Azure region for deployment')
@allowed([
  'westeurope'
])
param location string = 'westeurope'

@description('SKU tier (Free only: cannot incur hosting charges)')
@allowed([
  'Free'
])
param sku string = 'Free'

resource staticWebApp 'Microsoft.Web/staticSites@2022-09-01' = {
  name: appName
  location: location
  sku: {
    name: sku
    tier: sku
  }
  properties: {
    repositoryUrl: 'https://github.com/bdjames038/simplesourdough-showcase'
    branch: 'main'
  }
}

output staticWebAppUrl string = staticWebApp.properties.defaultHostname
