export const emailContent = (code: string) => `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html dir="ltr" lang="en">
  <head>
    <meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
    <meta name="x-apple-disable-message-reformatting" />
  </head>
  <body style="background-color:#f6f9fc">
    <table
      border="0"
      width="100%"
      cellpadding="0"
      cellspacing="0"
      role="presentation"
      align="center">
      <tbody>
        <tr>
          <td
            style='background-color:#f6f9fc;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif;padding:10px 0'>
            <table
              align="center"
              width="100%"
              border="0"
              cellpadding="0"
              cellspacing="0"
              role="presentation"
              style="max-width:480px;background-color:#ffffff;margin:0 auto;padding:40px 20px;border-radius:12px;box-shadow:0 4px 20px rgba(0, 0, 0, 0.05)">
              <tbody>
                <tr style="width:100%">
                  <td>
                    <table
                      align="center"
                      width="100%"
                      border="0"
                      cellpadding="0"
                      cellspacing="0"
                      role="presentation"
                      style="text-align:center;margin-bottom:30px">
                      <tbody>
                        <tr>
                          <td>
                            <p
                              style="font-size:24px;line-height:24px;font-weight:bold;color:#5970F6;margin:0;margin-top:0;margin-bottom:0;margin-left:0;margin-right:0">
                              Co-Fleeter
                            </p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <table
                      align="center"
                      width="100%"
                      border="0"
                      cellpadding="0"
                      cellspacing="0"
                      role="presentation"
                      style="text-align:center">
                      <tbody>
                        <tr>
                          <td>
                            <h1
                              style="font-size:24px;font-weight:800;color:#1a1a1a;margin:0 0 20px">
                              Email verification
                            </h1>
                            <p
                              style="font-size:16px;line-height:26px;color:#525f7f;margin-bottom:20px;margin-top:16px">
                              To verify your account, please enter the 6-digit code below.
                            </p>
                            <table
                              align="center"
                              width="100%"
                              border="0"
                              cellpadding="0"
                              cellspacing="0"
                              role="presentation"
                              style="background:#f4f7fa;border-radius:8px;margin:30px auto;padding:20px;width:100%;max-width:280px">
                              <tbody>
                                <tr>
                                  <td>
                                    <p
                                      style="font-size:32px;line-height:24px;font-family:monospace;font-weight:700;letter-spacing:8px;color:#5970F6;margin:0;display:inline-block;text-align:center;margin-top:0;margin-bottom:0;margin-left:0;margin-right:0">
                                      ${code}
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                            <p
                              style="font-size:14px;line-height:24px;color:#8898aa;margin-top:20px;margin-bottom:16px">
                              If you did not request this, please ignore this email.<br/>The verification code expires in 3 minutes.
                            </p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <hr
                      style="width:100%;border:none;border-top:1px solid #eaeaea;border-color:#e6ebf1;margin:30px 0" />
                    <table
                      align="center"
                      width="100%"
                      border="0"
                      cellpadding="0"
                      cellspacing="0"
                      role="presentation"
                      style="text-align:center">
                      <tbody>
                        <tr>
                          <td>
                            <p
                              style="font-size:12px;line-height:24px;color:#8898aa;margin:0 0 10px;margin-top:0;margin-right:0;margin-bottom:10px;margin-left:0">
                              © 2025 Co-Fleeter. All rights reserved.
                            </p>
                            <a
                              href="https://www.co-fleeter.com/"
                              style="color:#5970F6;text-decoration-line:none;font-size:12px;text-decoration:underline"
                              target="_blank"
                              >Go to website</a
                            >
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>
`;
