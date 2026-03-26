import {test, expect} from '../src/fixtures/BaseFixture';
import { getLoginUsers } from '../src/utils/testDataManager';

const users = getLoginUsers();

users.forEach((user) => {
    test(`Login test for ${user.Case}`, async ({loginPage}) => {
        await loginPage.login(user.username, user.password);
        if(user.Result==='Pass') {
            await expect(loginPage.swagLabs).toHaveText(user.textVal);
            await loginPage.logout();
}
        else
            await expect(loginPage.error).toHaveText(user.textVal);
    })
});



